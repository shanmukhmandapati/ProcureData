import { Download, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { InsightCard } from '../shared/InsightCard'
import { KPITile } from '../shared/KPITile'
import { SpendTrendChart } from './charts/SpendTrendChart'
import { SpendTypeSplit } from './charts/SpendTypeSplit'
import { useKPIs, useInsightCards, useMonthlySpend } from '../../hooks/useInsights'
import { SEED_KPIS, SEED_INSIGHTS, SEED_MONTHLY_SPEND, SEED_SPEND_TYPE } from '../../lib/seed-data'

export function CommandCentre() {
  const { data: kpis } = useKPIs()
  const { data: insights } = useInsightCards()
  const { data: monthlySpend } = useMonthlySpend()
  const [showExport, setShowExport] = useState(false)

  const displayKPIs = kpis ?? SEED_KPIS
  const displayInsights = insights ?? SEED_INSIGHTS
  const displaySpend = monthlySpend ?? SEED_MONTHLY_SPEND

  const exportOptions = ['Export as PDF', 'Export as Excel', 'Export as CSV']

  return (
    <div className="h-full overflow-y-auto bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-h1 text-[var(--text)]">Command Centre</h1>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Last updated 01 Jul 2025 09:47 · Global Estate
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)] border border-[var(--border)] transition-colors">
              <RefreshCw size={14} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowExport((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-[var(--brand-blue)] text-white hover:bg-blue-700 transition-colors"
              >
                <Download size={14} />
                <span>Export</span>
              </button>
              {showExport && (
                <div className="absolute right-0 top-full mt-1 card py-1 w-44 z-10">
                  {exportOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setShowExport(false)}
                      className="w-full text-left px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)] transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Proactive insights strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {displayInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
          {displayKPIs.map((kpi) => (
            <KPITile key={kpi.id} kpi={kpi} />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Spend trend */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-h2 text-[var(--text)]">Spend Trend</h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">PO vs Invoiced — FY 2024 ($M)</p>
              </div>
            </div>
            <SpendTrendChart data={displaySpend} />
          </div>

          {/* Spend type split */}
          <div className="card p-5">
            <div className="mb-4">
              <h2 className="text-h2 text-[var(--text)]">Spend by Type</h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">FY 2024 allocation</p>
            </div>
            <SpendTypeSplit data={SEED_SPEND_TYPE} total="$215.3M" />
          </div>
        </div>
      </div>
    </div>
  )
}
