import { cn } from '../../lib/utils'

interface ConfidencePillProps {
  level: 'High' | 'Medium' | 'Low'
  className?: string
}

export function ConfidencePill({ level, className }: ConfidencePillProps) {
  const styles = {
    High: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
    Low: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
  }

  const dot = {
    High: 'bg-green-500',
    Medium: 'bg-amber-500',
    Low: 'bg-red-500',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        styles[level],
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', dot[level])} />
      {level} Confidence
    </span>
  )
}
