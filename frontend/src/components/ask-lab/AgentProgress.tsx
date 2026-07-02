import { Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { ProgressStep } from '../../lib/types'

interface AgentProgressProps {
  steps: ProgressStep[]
  currentStep: ProgressStep | null
  completedSteps: ProgressStep[]
  className?: string
}

export function AgentProgress({ steps, currentStep, completedSteps, className }: AgentProgressProps) {
  return (
    <AnimatePresence>
      {currentStep && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={cn('overflow-hidden', className)}
        >
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              {steps.map((step, i) => {
                const isCompleted = completedSteps.includes(step)
                const isCurrent = currentStep === step
                const isPending = !isCompleted && !isCurrent

                return (
                  <div key={step} className="flex items-center gap-1.5">
                    {i > 0 && (
                      <div
                        className={cn(
                          'h-px flex-1 min-w-3 max-w-6 transition-colors duration-300',
                          isCompleted || completedSteps.includes(steps[i - 1])
                            ? 'bg-[var(--brand-blue)]'
                            : 'bg-[var(--border)]'
                        )}
                      />
                    )}
                    <div className="flex items-center gap-1">
                      <div className="relative flex-shrink-0">
                        {isCompleted ? (
                          <div className="w-4 h-4 rounded-full bg-[var(--brand-blue)] flex items-center justify-center">
                            <Check size={10} className="text-white" />
                          </div>
                        ) : isCurrent ? (
                          <div className="progress-dot" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[var(--border)]" />
                        )}
                      </div>
                      <span
                        className={cn(
                          'text-xs whitespace-nowrap transition-colors duration-200 hidden sm:block',
                          isCurrent ? 'text-[var(--brand-blue)] font-medium' : '',
                          isCompleted ? 'text-[var(--text-subtle)]' : '',
                          isPending ? 'text-[var(--text-subtle)]' : ''
                        )}
                      >
                        {step}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
