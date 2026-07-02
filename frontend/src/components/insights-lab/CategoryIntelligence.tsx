import { useState } from 'react'
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'
import { useCategories } from '../../hooks/useInsights'
import { SEED_CATEGORIES } from '../../lib/seed-data'
import type { Category } from '../../lib/types'

interface CategoryRowProps {
  cat: Category
  totalSpend: number
}

function CoverageBar({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all',
            pct >= 85 ? 'bg-green-500' : pct >= 70 ? 'bg-amber-500' : 'bg-red-500'
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        className={cn(
          'text-xs font-semibold tabular-nums',
          pct >= 85 ? 'text-green-600 dark:text-green-400' : pct >= 70 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'
        )}
      >
        {pct}%
      </span>
    </div>
  )
}

function CategoryRow({ cat, totalSpend }: CategoryRowProps) {
  const [expanded, setExpanded] = useState(false)
  const isUnclassified = cat.l1.includes('Unclassified') || cat.coverage < 50
  const spendPct = ((cat.spend / totalSpend) * 100).toFixed(1)

  return (
    <div className={cn(
      'border-b border-[var(--border)] last:border-0',
      isUnclassified && 'bg-amber-50/30 dark:bg-amber-900/5'
    )}>
      {/* L1 row */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[var(--bg)] transition-colors text-left group"
      >
        <div className="w-5 flex-shrink-0 text-[var(--text-muted)]">
          {expanded ? (
            <ChevronDown size={16} className="text-[var(--brand-blue)]" />
          ) : (
            <ChevronRight size={16} className="group-hover:text-[var(--brand-blue)]" />
          )}
        </div>

        {isUnclassified && (
          <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[var(--text)]">{cat.l1}</span>
            <span className="text-[10px] text-[var(--text-subtle)] tabular-nums">({spendPct}%)</span>
          </div>
        </div>

        {/* Spend */}
        <div className="text-right min-w-[80px] flex-shrink-0">
          <p className="text-sm font-semibold tabular-nums text-[var(--text)]">
            ${(cat.spend / 1_000_000).toFixed(1)}M
          </p>
        </div>

        {/* Trend */}
        <div className="min-w-[60px] flex-shrink-0 flex justify-end">
          {cat.trend !== undefined && (
            <span className={cn(
              'flex items-center gap-0.5 text-xs font-medium tabular-nums',
              cat.trend >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}>
              {cat.trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {Math.abs(cat.trend)}%
            </span>
          )}
        </div>

        {/* Coverage */}
        <div className="min-w-[120px] flex-shrink-0 flex justify-end">
          <CoverageBar pct={cat.coverage} />
        </div>
      </button>

      {/* L2 rows */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="bg-[var(--bg)] border-t border-[var(--border)]">
              {cat.l2s.map((l2, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 border-b border-[var(--border)] last:border-0 pl-12"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--border)] flex-shrink-0" />
                  <span className="text-xs text-[var(--text-muted)] flex-1">{l2}</span>
                  {l2 === 'Pending Classification' && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                      Needs review
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function CategoryIntelligence() {
  const { data: categories } = useCategories()
  const displayCats = categories ?? SEED_CATEGORIES
  const totalSpend = displayCats.reduce((sum, c) => sum + c.spend, 0)
  const avgCoverage = Math.round(displayCats.reduce((sum, c) => sum + c.coverage, 0) / displayCats.length)
  const unclassifiedSpend = displayCats.find((c) => c.l1.includes('Unclassified'))?.spend ?? 0

  return (
    <div className="h-full overflow-y-auto bg-[var(--bg)]">
      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-h1 text-[var(--text)]">Category Intelligence</h1>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {displayCats.length} L1 categories · {displayCats.reduce((sum, c) => sum + c.l2s.length, 0)} L2 sub-categories
          </p>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-2">Avg. Contract Coverage</p>
            <p className="text-2xl font-semibold tabular-nums text-[var(--brand-blue)]">{avgCoverage}%</p>
            <div className="mt-2 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--brand-blue)] rounded-full" style={{ width: `${avgCoverage}%` }} />
            </div>
          </div>
          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-2">Unclassified Spend</p>
            <p className="text-2xl font-semibold tabular-nums text-amber-600 dark:text-amber-400">
              ${(unclassifiedSpend / 1_000_000).toFixed(1)}M
            </p>
            <p className="text-xs text-[var(--text-subtle)] mt-1">Needs classification</p>
          </div>
          <div className="card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-2">Categories Below 70%</p>
            <p className="text-2xl font-semibold tabular-nums text-red-600 dark:text-red-400">
              {displayCats.filter((c) => c.coverage < 70).length}
            </p>
            <p className="text-xs text-[var(--text-subtle)] mt-1">Require attention</p>
          </div>
        </div>

        {/* Unclassified alert */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50/60 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50 mb-5">
          <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Global Unclassified bucket</p>
            <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
              $8.9M in spend with only 31% contract coverage. Includes pending classification, cross-entity spend, and intercompany recharges. Requires immediate review and taxonomy mapping.
            </p>
          </div>
        </div>

        {/* Category taxonomy table */}
        <div className="card overflow-hidden">
          {/* Table header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg)]">
            <div className="w-5 flex-shrink-0" />
            <div className="flex-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Category</div>
            <div className="text-right min-w-[80px] flex-shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Spend</div>
            <div className="min-w-[60px] text-right flex-shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Trend</div>
            <div className="min-w-[120px] text-right flex-shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Coverage</div>
          </div>

          {displayCats.map((cat) => (
            <CategoryRow key={cat.id} cat={cat} totalSpend={totalSpend} />
          ))}
        </div>
      </div>
    </div>
  )
}
