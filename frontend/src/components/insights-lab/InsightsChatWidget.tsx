import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Sparkles, Minimize2 } from 'lucide-react'
import { useAsk } from '../../hooks/useAsk'
import { QueryComposer } from '../ask-lab/QueryComposer'
import { ChatLog } from '../ask-lab/ChatLog'
import { AgentProgress } from '../ask-lab/AgentProgress'

export function InsightsChatWidget() {
  const [open, setOpen] = useState(false)
  const [chatKey, setChatKey] = useState(0)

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
  } = useAsk()

  const handleNewChat = () => {
    startNewChat()
    setChatKey((k) => k + 1)
  }

  const lastAnswer = session?.messages.slice().reverse().find(
    (m) => m.type === 'answer' && !m.isStreaming
  )
  const suggestions = lastAnswer?.meta?.followUpQuestions ?? []

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <>
      {/* Floating action button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="fab"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[var(--brand-blue)] text-white shadow-lg hover:bg-blue-700 hover:shadow-xl flex items-center justify-center transition-colors"
            title="Ask AI"
          >
            <MessageCircle size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed bottom-6 right-6 z-50 w-[420px] h-[600px] flex flex-col rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-2xl overflow-hidden"
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)] flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-navy)] flex items-center justify-center">
                  <Sparkles size={13} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Procurement AI</p>
                  <p className="text-[10px] text-[var(--text-subtle)]">Ask anything about your data</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {hasSession && (
                  <button
                    onClick={handleNewChat}
                    className="text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--brand-blue)] px-2 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                  >
                    New chat
                  </button>
                )}
                <button
                  onClick={handleClose}
                  title="Minimise"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg)] transition-colors"
                >
                  <Minimize2 size={15} />
                </button>
                <button
                  onClick={handleClose}
                  title="Close"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--danger-red)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div key={chatKey} className="flex-1 flex flex-col overflow-hidden bg-[var(--bg)]">
              {!hasSession ? (
                /* Empty state */
                <div className="flex-1 flex flex-col items-center justify-center px-5 gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                    <Sparkles size={22} className="text-[var(--brand-blue)]" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[var(--text)] mb-1">Ask Procurement AI</p>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Ask questions about spend, vendors, contracts, and savings opportunities.
                    </p>
                  </div>
                  {/* Suggestion chips */}
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {[
                      'Top vendors by spend',
                      'Are we buying off contract?',
                      'Which vendors overlap?',
                      'JAVA services coverage',
                    ].map((chip) => (
                      <button
                        key={chip}
                        onClick={() => sendMessage(chip)}
                        className="text-[11px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Active chat */
                <ChatLog
                  session={session!}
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

              {/* Agent progress (empty-state phase) */}
              {isLoading && !hasSession && (
                <div className="px-4 pb-3">
                  <AgentProgress
                    steps={progressSteps}
                    currentStep={currentProgress}
                    completedSteps={completedSteps}
                  />
                </div>
              )}

              {/* Suggested questions strip */}
              {!isLoading && suggestions.length > 0 && (
                <div className="flex-shrink-0 px-3 pt-2 border-t border-[var(--border)] bg-[var(--surface)]">
                  <div className="flex items-center gap-1 mb-1.5">
                    <Sparkles size={10} className="text-[var(--brand-blue)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                      Suggested
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 pb-2">
                    {suggestions.slice(0, 2).map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Composer */}
              <div className="flex-shrink-0 px-3 py-3 border-t border-[var(--border)] bg-[var(--surface)]">
                <QueryComposer
                  onSubmit={sendMessage}
                  disabled={isLoading}
                  placeholder="Ask a procurement question…"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
