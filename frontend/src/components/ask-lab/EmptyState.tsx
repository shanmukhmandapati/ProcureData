import { motion } from 'framer-motion'
import { QueryComposer } from './QueryComposer'
import { InsightCard } from '../shared/InsightCard'
import { useInsightCards } from '../../hooks/useInsights'
import { SEED_INSIGHTS } from '../../lib/seed-data'

interface EmptyStateProps {
  onSubmit: (query: string) => void
  isLoading?: boolean
  initialQuery?: string
}

const SUGGESTED_QUERIES = [
  'Who were our top 5 / 10 OEMs in the last 18 months?',
  'Show spend on a rolling window (last 18 months), not just FY',
  'Are we buying off contract?',
  'Which vendors are doing the same thing?',
  'Do we have a vendor for JAVA services?',
]

export function EmptyState({ onSubmit, isLoading, initialQuery }: EmptyStateProps) {
  const { data: insights } = useInsightCards()
  const displayInsights = insights ?? SEED_INSIGHTS

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <h1 className="text-h1 text-[var(--brand-navy)] dark:text-white mb-2">
            Ask Procurement Intelligence AI
          </h1>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-md mx-auto">
            Ask questions about spend, vendors, contracts, and savings opportunities across your global estate.
          </p>
        </motion.div>

        {/* Query composer */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.05 }}
          className="mb-8"
        >
          <QueryComposer
            onSubmit={onSubmit}
            disabled={isLoading}
            autoFocus
            initialValue={initialQuery}
          />
        </motion.div>

        {/* Suggested chips */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
          className="mb-10"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
            Try asking
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUERIES.map((q, i) => (
              <button
                key={i}
                onClick={() => onSubmit(q)}
                disabled={isLoading}
                className="px-3.5 py-2 rounded-full text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.15 }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
            Insights you should look at
          </p>
          <div className="space-y-3">
            {displayInsights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
