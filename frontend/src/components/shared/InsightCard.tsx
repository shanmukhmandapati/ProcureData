import { AlertTriangle, AlertCircle, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'
import type { InsightCard as InsightCardType } from '../../lib/types'

interface InsightCardProps {
  insight: InsightCardType
  className?: string
}

export function InsightCard({ insight, className }: InsightCardProps) {
  const isRed = insight.severity === 'red'
  const isAmber = insight.severity === 'amber'

  const containerStyles = cn(
    'card relative flex gap-3 p-4 border-l-4 cursor-pointer group',
    isRed && 'border-l-[var(--danger-red)] bg-red-50/60 dark:bg-red-900/10',
    isAmber && 'border-l-[var(--warn-amber)] bg-amber-50/60 dark:bg-amber-900/10',
    !isRed && !isAmber && 'border-l-[var(--brand-blue)] bg-blue-50/60 dark:bg-blue-900/10',
    className
  )

  const iconStyles = cn(
    'flex-shrink-0 mt-0.5',
    isRed && 'text-[var(--danger-red)]',
    isAmber && 'text-[var(--warn-amber)]',
    !isRed && !isAmber && 'text-[var(--brand-blue)]'
  )

  const Icon = isRed ? AlertCircle : AlertTriangle

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      <Link to={insight.link} className={containerStyles}>
        <Icon size={18} className={iconStyles} />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[var(--text)] leading-snug mb-1">
            {insight.title}
          </p>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {insight.finding}
          </p>
          <div className="mt-2 flex items-center gap-1 text-xs font-medium text-[var(--brand-blue)] group-hover:gap-2 transition-all">
            {insight.linkLabel}
            <ArrowRight size={12} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
