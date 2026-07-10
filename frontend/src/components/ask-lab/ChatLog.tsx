import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'
import { ChatMessage } from './ChatMessage'
import { AgentProgress } from './AgentProgress'
import type { ChatSession, ProgressStep } from '../../lib/types'

interface ChatLogProps {
  session: ChatSession
  isLoading: boolean
  currentProgress: ProgressStep | null
  completedSteps: ProgressStep[]
  progressSteps: ProgressStep[]
  onClarifyAnswer: (answer: string) => void
  onRemoveMessage: (id: string) => void
  onClearAll: () => void
  onSendMessage: (q: string) => void
}

export function ChatLog({
  session,
  isLoading,
  currentProgress,
  completedSteps,
  progressSteps,
  onClarifyAnswer,
  onRemoveMessage,
  onClearAll,
  onSendMessage,
}: ChatLogProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [session.messages.length, currentProgress])

  const hasMessages = session.messages.length > 0

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <div className="flex-1 px-6 py-4 space-y-4">
        {session.messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onClarifyAnswer={onClarifyAnswer}
            onRemove={() => onRemoveMessage(message.id)}
            onFollowUp={onSendMessage}
          />
        ))}

        {/* Agent progress */}
        {isLoading && (
          <AgentProgress
            steps={progressSteps}
            currentStep={currentProgress}
            completedSteps={completedSteps}
          />
        )}

        <div ref={bottomRef} />
      </div>

      {/* Remove all bar */}
      {hasMessages && !isLoading && (
        <div className="flex-shrink-0 flex justify-center pb-3 px-6">
          <button
            onClick={onClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-subtle)] hover:text-[var(--danger-red)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 size={13} />
            Remove all logs
          </button>
        </div>
      )}
    </div>
  )
}
