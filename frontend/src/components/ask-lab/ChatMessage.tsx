import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { AnswerCard } from './AnswerCard'
import { ClarifyCard } from './ClarifyCard'
import type { ChatMessage as ChatMessageType } from '../../lib/types'

interface ChatMessageProps {
  message: ChatMessageType
  onClarifyAnswer?: (answer: string) => void
  onRemove?: () => void
  onFollowUp?: (question: string) => void
}

function RemoveBtn({ onRemove }: { onRemove?: () => void }) {
  if (!onRemove) return null
  return (
    <button
      onClick={onRemove}
      title="Remove message"
      className="opacity-0 group-hover:opacity-100 flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-[var(--text-subtle)] hover:text-[var(--danger-red)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-150"
    >
      <X size={13} />
    </button>
  )
}

export function ChatMessage({ message, onClarifyAnswer, onRemove, onFollowUp }: ChatMessageProps) {
  if (message.role === 'user') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="flex justify-end items-start gap-1.5 group"
      >
        <RemoveBtn onRemove={onRemove} />
        <div className="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-md bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
          <p className="text-sm text-[var(--text)] leading-relaxed">{message.content}</p>
          <p className="text-[10px] text-[var(--text-subtle)] mt-1.5 text-right">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </motion.div>
    )
  }

  if (message.type === 'clarify' && message.clarify) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="group relative"
      >
        <div className="absolute -right-1 top-1 z-10">
          <RemoveBtn onRemove={onRemove} />
        </div>
        <ClarifyCard
          clarify={message.clarify}
          onAnswer={onClarifyAnswer ?? (() => {})}
        />
      </motion.div>
    )
  }

  if (message.type === 'answer' && message.meta) {
    return (
      <div className="group">
        {/* AI label row */}
        <div className={cn('flex items-center justify-between gap-2 mb-2')}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-navy)] flex items-center justify-center">
              <span className="text-[9px] font-bold text-white">AI</span>
            </div>
            <span className="text-xs font-medium text-[var(--text-muted)]">Procurement Intelligence AI</span>
          </div>
          <RemoveBtn onRemove={onRemove} />
        </div>
        <AnswerCard
          content={message.content}
          meta={message.meta}
          isStreaming={message.isStreaming}
          onFollowUp={onFollowUp}
        />
      </div>
    )
  }

  // Generic text message
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="flex items-start gap-2 group"
    >
      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-navy)] flex items-center justify-center flex-shrink-0 mt-0.5">
        <span className="text-[9px] font-bold text-white">AI</span>
      </div>
      <div className="card px-4 py-3 flex-1">
        <p className="text-sm text-[var(--text)] leading-relaxed">{message.content}</p>
      </div>
      <RemoveBtn onRemove={onRemove} />
    </motion.div>
  )
}
