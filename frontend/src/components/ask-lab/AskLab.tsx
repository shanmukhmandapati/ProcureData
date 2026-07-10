import { useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import { EmptyState } from './EmptyState'
import { ChatLog } from './ChatLog'
import { QueryComposer } from './QueryComposer'
import { useAsk } from '../../hooks/useAsk'
import { useChatContext } from '../../lib/chat-context'

interface AskLabProps {
  pendingQuery?: string
  onQueryConsumed?: () => void
  onNewChat?: () => void
  initialSessionId?: string
}

export function AskLab({ pendingQuery, onQueryConsumed, onNewChat, initialSessionId }: AskLabProps) {
  const { getSession } = useChatContext()
  const initialSession = initialSessionId ? getSession(initialSessionId) : undefined

  const {
    session,
    isLoading,
    currentProgress,
    completedSteps,
    sendMessage,
    handleClarifyAnswer,
    startNewChat,
    removeMessage,
    clearAllMessages,
    hasSession,
    progressSteps,
  } = useAsk({ initialSession })

  // Consume pending query from command palette / chip click
  useEffect(() => {
    if (pendingQuery) {
      sendMessage(pendingQuery)
      onQueryConsumed?.()
    }
  }, [pendingQuery]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleNewChat = () => {
    startNewChat()
    onNewChat?.()
  }

  // Suggestions from the last completed answer
  const lastAnswer = session?.messages.slice().reverse().find(
    (m) => m.type === 'answer' && !m.isStreaming
  )
  const suggestions = lastAnswer?.meta?.followUpQuestions ?? []

  if (!hasSession) {
    return (
      <div className="h-full flex flex-col bg-[var(--bg)]">
        <EmptyState onSubmit={sendMessage} isLoading={isLoading} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-[var(--bg)]">
      {/* Chat header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-[var(--border)] bg-[var(--surface)] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[var(--text)] truncate max-w-xs">
            {session?.title ?? 'New Session'}
          </h2>
          <p className="text-xs text-[var(--text-subtle)] mt-0.5">
            {session?.messages.filter((m) => m.role === 'user').length ?? 0} queries
          </p>
        </div>
        <button
          onClick={handleNewChat}
          className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--brand-blue)] transition-colors px-2 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
        >
          New Chat
        </button>
      </div>

      {/* Messages */}
      {session && (
        <ChatLog
          session={session}
          isLoading={isLoading}
          currentProgress={currentProgress}
          completedSteps={completedSteps}
          progressSteps={progressSteps}
          onClarifyAnswer={handleClarifyAnswer}
          onRemoveMessage={removeMessage}
          onClearAll={clearAllMessages}
          onSendMessage={sendMessage}
        />
      )}

      {/* Suggested questions strip */}
      {!isLoading && suggestions.length > 0 && (
        <div className="flex-shrink-0 px-6 pt-3 border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={11} className="text-[var(--brand-blue)]" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
              Suggested questions
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 pb-2">
            {suggestions.slice(0, 3).map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer */}
      <div className="flex-shrink-0 px-6 py-4 border-t border-[var(--border)] bg-[var(--surface)]">
        <QueryComposer
          onSubmit={sendMessage}
          disabled={isLoading}
          placeholder="Ask a follow-up question…"
        />
      </div>
    </div>
  )
}
