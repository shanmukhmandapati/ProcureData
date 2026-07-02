import { useState } from 'react'
import { ChevronDown, Database, Users, FileText, Tag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { SourceItem } from '../../lib/types'

interface SourceExpanderProps {
  sources: SourceItem[]
  className?: string
}

const iconMap = {
  spend: Database,
  supplier: Users,
  contract: FileText,
  category: Tag,
}

const colorMap = {
  spend: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
  supplier: 'text-violet-600 bg-violet-50 dark:bg-violet-900/20 dark:text-violet-400',
  contract: 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400',
  category: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
}

export function SourceExpander({ sources, className }: SourceExpanderProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className={cn('text-sm', className)}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
      >
        <span className="font-medium">{sources.length} data sources</span>
        <ChevronDown
          size={14}
          className={cn('transition-transform duration-150', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="mt-2 space-y-1.5">
              {sources.map((source) => {
                const Icon = iconMap[source.type]
                return (
                  <div
                    key={source.name}
                    className="flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg bg-[var(--bg)]"
                  >
                    <div className="flex items-center gap-2">
                      <span className={cn('p-1 rounded-md', colorMap[source.type])}>
                        <Icon size={12} />
                      </span>
                      <span className="text-xs font-medium text-[var(--text)]">{source.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                      <span className="tabular-nums">{source.records.toLocaleString()} records</span>
                      <span className="font-medium text-green-600 dark:text-green-400">{source.coverage}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
