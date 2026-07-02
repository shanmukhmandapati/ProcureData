import { TrendingUp, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { KPI } from '../../lib/types'

interface KPITileProps {
  kpi: KPI
  className?: string
}

const colorConfig = {
  green: {
    value: 'text-[var(--success-green)]',
    trend: 'text-[var(--success-green)] bg-green-50 dark:bg-green-900/20',
    icon: 'bg-green-50 text-[var(--success-green)] dark:bg-green-900/20',
  },
  violet: {
    value: 'text-[var(--metric-violet)]',
    trend: 'text-[var(--metric-violet)] bg-violet-50 dark:bg-violet-900/20',
    icon: 'bg-violet-50 text-[var(--metric-violet)] dark:bg-violet-900/20',
  },
  blue: {
    value: 'text-[var(--brand-blue)]',
    trend: 'text-[var(--brand-blue)] bg-blue-50 dark:bg-blue-900/20',
    icon: 'bg-blue-50 text-[var(--brand-blue)] dark:bg-blue-900/20',
  },
  cyan: {
    value: 'text-[var(--accent-cyan)]',
    trend: 'text-[var(--accent-cyan)] bg-cyan-50 dark:bg-cyan-900/20',
    icon: 'bg-cyan-50 text-[var(--accent-cyan)] dark:bg-cyan-900/20',
  },
}

export function KPITile({ kpi, className }: KPITileProps) {
  const colors = colorConfig[kpi.color]
  const isPositive = kpi.trend >= 0
  const TrendIcon = isPositive ? TrendingUp : TrendingDown

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={cn(
        'card p-5 cursor-default select-none',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
          {kpi.label}
        </p>
        <span
          className={cn(
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium tabular-nums',
            colors.trend
          )}
        >
          <TrendIcon size={11} />
          {Math.abs(kpi.trend).toFixed(1)}%
        </span>
      </div>

      <p className={cn('text-2xl font-semibold tabular-nums leading-none mb-1', colors.value)}>
        {kpi.value}
      </p>

      <p className="text-xs text-[var(--text-subtle)] mt-1">{kpi.subNote}</p>
    </motion.div>
  )
}
