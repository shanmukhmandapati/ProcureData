import { useState } from 'react'
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { cn } from '../../lib/utils'
import { useCategories, useMonthlySpend } from '../../hooks/useInsights'
import { SEED_CATEGORIES, SEED_MONTHLY_SPEND, SEED_REGION_SPEND } from '../../lib/seed-data'
import { SpendTrendChart } from './charts/SpendTrendChart'

type Period = '12M' | '18M' | '24M'

const OFF_CONTRACT_FLAGS = [
  { supplier: 'Dell Technologies', category: 'IT Hardware', region: 'APAC', amount: 2800000, items: 38 },
  { supplier: 'Cisco Systems', category: 'IT Hardware', region: 'APAC', amount: 1400000, items: 24 },
  { supplier: 'Westcon-Comstor', category: 'IT Services', region: 'EMEA', amount: 1100000, items: 15 },
]

export function SpendAnalytics() {
  const [period, setPeriod] = useState<Period>('12M')
  const [sortBy, setSortBy] = useState<'spend' | 'coverage'>('spend')
  const { data: categories } = useCategories()
  const { data: monthlySpend } = useMonthlySpend()

  const displayCategories = [...(categories ?? SEED_CATEGORIES)].sort((a, b) =>
    sortBy === 'spend' ? b.spend - a.spend : a.coverage - b.coverage
  )
  const displaySpend = monthlySpend ?? SEED_MONTHLY_SPEND
  const maxCategorySpend = Math.max(...displayCategories.map((c) => c.spend))

  return (
    <div className="h-full overflow-y-auto bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-h1 text-[var(--text)]">Spend Analytics</h1>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Global procurement spend analysis</p>
          </div>

          {/* Period toggle */}
          <div className="flex items-center bg-[var(--surface)] border border-[var(--border)] rounded-lg p-1">
            {(['12M', '18M', '24M'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                  period === p
                    ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                )}
              >
                Last {p}
              </button>
            ))}
          </div>
        </div>

        {/* Spend trend */}
        <div className="card p-5 mb-5">
          <h2 className="text-h2 text-[var(--text)] mb-1">Spend Trend — {period}</h2>
          <p className="text-xs text-[var(--text-muted)] mb-4">PO vs Invoiced spend ($M)</p>
          <SpendTrendChart data={displaySpend} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
          {/* Category spend table */}
          <div className="lg:col-span-3 card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-h2 text-[var(--text)]">Spend by Category</h2>
              <div className="flex items-center gap-1">
                <span className="text-xs text-[var(--text-subtle)]">Sort:</span>
                <button
                  onClick={() => setSortBy('spend')}
                  className={cn('text-xs px-2 py-1 rounded transition-colors', sortBy === 'spend' ? 'text-[var(--brand-blue)] font-medium' : 'text-[var(--text-muted)]')}
                >
                  Spend
                </button>
                <button
                  onClick={() => setSortBy('coverage')}
                  className={cn('text-xs px-2 py-1 rounded transition-colors', sortBy === 'coverage' ? 'text-[var(--brand-blue)] font-medium' : 'text-[var(--text-muted)]')}
                >
                  Coverage
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {displayCategories.map((cat) => {
                const pct = (cat.spend / maxCategorySpend) * 100
                const isUnclassified = cat.l1.includes('Unclassified') || cat.coverage < 50

                return (
                  <div
                    key={cat.id}
                    className={cn(
                      'flex items-center gap-3 p-2.5 rounded-lg transition-colors hover:bg-[var(--bg)] group',
                      isUnclassified && 'bg-amber-50/40 dark:bg-amber-900/10'
                    )}
                  >
                    {isUnclassified && (
                      <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-medium text-[var(--text)] truncate">{cat.l1}</span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs font-semibold tabular-nums text-[var(--text)]">
                            ${(cat.spend / 1_000_000).toFixed(1)}M
                          </span>
                          {cat.trend !== undefined && (
                            <span className={cn(
                              'flex items-center gap-0.5 text-[10px] font-medium tabular-nums',
                              cat.trend >= 0 ? 'text-green-600' : 'text-red-600'
                            )}>
                              {cat.trend >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                              {Math.abs(cat.trend)}%
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--brand-blue)]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className={cn(
                          'text-[10px] font-medium tabular-nums flex-shrink-0',
                          cat.coverage < 70 ? 'text-amber-600' : 'text-[var(--text-subtle)]'
                        )}>
                          {cat.coverage}% cov.
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Region spend */}
          <div className="lg:col-span-2 card p-5">
            <h2 className="text-h2 text-[var(--text)] mb-1">Spend by Region</h2>
            <p className="text-xs text-[var(--text-muted)] mb-4">FY 2024</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                layout="vertical"
                data={SEED_REGION_SPEND}
                margin={{ left: 8, right: 16, top: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'Inter' }}
                  tickFormatter={(v: number) => `$${(v / 1_000_000).toFixed(0)}M`}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="region"
                  tick={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'Inter' }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                  formatter={(v: number) => [`$${(v / 1_000_000).toFixed(1)}M`, 'Spend']}
                />
                <Bar dataKey="spend" fill="#0072CE" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-3 space-y-1">
              {SEED_REGION_SPEND.map((r) => (
                <div key={r.region} className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">{r.region}</span>
                  <span className="tabular-nums font-medium text-[var(--text)]">{r.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Off-contract spend */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} className="text-amber-500" />
            <h2 className="text-h2 text-[var(--text)]">Off-Contract Spend Flags</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  {['Supplier', 'Category', 'Region', 'Off-Contract Amount', 'Line Items'].map((h) => (
                    <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {OFF_CONTRACT_FLAGS.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg)] transition-colors"
                  >
                    <td className="px-3 py-3 font-medium text-[var(--text)]">{row.supplier}</td>
                    <td className="px-3 py-3 text-[var(--text-muted)]">{row.category}</td>
                    <td className="px-3 py-3 text-[var(--text-muted)]">{row.region}</td>
                    <td className="px-3 py-3 tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                      ${(row.amount / 1_000_000).toFixed(1)}M
                    </td>
                    <td className="px-3 py-3 tabular-nums text-[var(--text-muted)]">{row.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
