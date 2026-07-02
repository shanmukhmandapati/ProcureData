import { HelpCircle } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { ClarifyData } from '../../lib/types'

interface ClarifyCardProps {
  clarify: ClarifyData
  onAnswer: (answer: string) => void
  className?: string
}

export function ClarifyCard({ clarify, onAnswer, className }: ClarifyCardProps) {
  const [customInput, setCustomInput] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  const handleOptionClick = (value: string) => {
    setSelected(value)
    onAnswer(value)
  }

  const handleCustomSubmit = () => {
    if (customInput.trim()) {
      onAnswer(customInput.trim())
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/60 dark:bg-amber-900/10 p-4',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
          <HelpCircle size={16} className="text-amber-600 dark:text-amber-400" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[var(--text)] mb-0.5">
            I need a bit more context
          </p>
          <p className="text-sm text-[var(--text-muted)] mb-3">{clarify.question}</p>

          {/* Quick-pick chips */}
          <div className="flex flex-wrap gap-2 mb-3">
            {clarify.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleOptionClick(option.value)}
                disabled={selected !== null}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all',
                  selected === option.value
                    ? 'bg-[var(--brand-blue)] text-white border-[var(--brand-blue)]'
                    : 'bg-[var(--surface)] text-[var(--text)] border-[var(--border)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]',
                  selected !== null && selected !== option.value && 'opacity-40 cursor-not-allowed'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Custom input */}
          {!selected && (
            <div className="flex gap-2">
              <input
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
                placeholder="Or type a custom answer…"
                className="flex-1 text-sm px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-subtle)] outline-none focus:border-[var(--brand-blue)] transition-colors"
              />
              <button
                onClick={handleCustomSubmit}
                disabled={!customInput.trim()}
                className="px-3 py-1.5 rounded-lg bg-[var(--brand-blue)] text-white text-sm font-medium disabled:opacity-50 hover:bg-blue-700 transition-colors"
              >
                Go
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
