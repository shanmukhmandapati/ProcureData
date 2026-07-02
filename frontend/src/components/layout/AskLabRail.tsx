import { Plus, MessageSquare, ChevronLeft, ChevronRight, X, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'
import { useChatContext } from '../../lib/chat-context'
import type { ChatSession } from '../../lib/types'
import { truncate } from '../../lib/utils'

interface AskLabRailProps {
  collapsed: boolean
  onToggle: () => void
  activeSessionId?: string
  onSelectSession: (id: string) => void
  onNewChat: () => void
}

function relativeTime(date: Date): string {
  const diff = Date.now() - date.getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}

function groupSessions(sessions: ChatSession[]) {
  const now = Date.now()
  const today: ChatSession[] = []
  const yesterday: ChatSession[] = []
  const earlier: ChatSession[] = []

  sessions.forEach((s) => {
    const diff = now - s.updatedAt.getTime()
    const hours = diff / 3600000
    if (hours < 24) today.push(s)
    else if (hours < 48) yesterday.push(s)
    else earlier.push(s)
  })

  return { today, yesterday, earlier }
}

export function AskLabRail({
  collapsed,
  onToggle,
  activeSessionId,
  onSelectSession,
  onNewChat,
}: AskLabRailProps) {
  const { sessions, removeSession, clearAllSessions } = useChatContext()
  const { today, yesterday, earlier } = groupSessions(sessions)

  const groups = [
    { label: 'TODAY', items: today },
    { label: 'YESTERDAY', items: yesterday },
    { label: 'EARLIER', items: earlier },
  ].filter((g) => g.items.length > 0)

  return (
    <aside
      className={cn(
        'flex flex-col bg-[var(--surface)] border-r border-[var(--border)] transition-all duration-200 ease-out relative',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* New chat */}
      <div className={cn('p-3 flex-shrink-0', collapsed && 'px-2')}>
        <button
          onClick={onNewChat}
          className={cn(
            'flex items-center gap-2 bg-[var(--brand-blue)] text-white rounded-lg font-medium text-sm transition-all hover:bg-blue-700',
            collapsed ? 'w-10 h-10 justify-center mx-auto' : 'w-full px-3 py-2.5'
          )}
          title="New Chat"
        >
          <Plus size={16} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="overflow-hidden whitespace-nowrap"
              >
                New Chat
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Session history list */}
      <div className="flex-1 overflow-y-auto px-2 min-h-0">
        {!collapsed && sessions.length === 0 && (
          <p className="text-[11px] text-[var(--text-subtle)] text-center px-4 pt-6 leading-relaxed">
            Your conversations will appear here.
          </p>
        )}

        <AnimatePresence>
          {!collapsed &&
            groups.map((group) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="mb-3"
              >
                <div className="px-2 py-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                    {group.label}
                  </span>
                </div>
                <AnimatePresence>
                  {group.items.map((s) => (
                    <SessionItem
                      key={s.id}
                      session={s}
                      isActive={s.id === activeSessionId}
                      onClick={() => onSelectSession(s.id)}
                      onRemove={() => removeSession(s.id)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ))}
        </AnimatePresence>

        {/* Collapsed icon list */}
        {collapsed && (
          <div className="flex flex-col items-center gap-1 pt-2">
            {sessions.slice(0, 8).map((s) => (
              <button
                key={s.id}
                onClick={() => onSelectSession(s.id)}
                title={s.title}
                className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center transition-colors',
                  s.id === activeSessionId
                    ? 'bg-[var(--brand-blue)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]'
                )}
              >
                <MessageSquare size={16} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Remove all — pinned bottom */}
      <AnimatePresence>
        {!collapsed && sessions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="flex-shrink-0 px-3 pb-10 pt-2 border-t border-[var(--border)]"
          >
            <button
              onClick={clearAllSessions}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-[var(--text-subtle)] hover:text-[var(--danger-red)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <Trash2 size={13} />
              Remove all
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className={cn(
          'absolute bottom-4 flex items-center justify-center w-7 h-7 rounded-full',
          'bg-[var(--surface)] border border-[var(--border)] shadow-sm',
          'text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--brand-blue)] transition-colors',
          collapsed ? 'right-1/2 translate-x-1/2' : '-right-3.5'
        )}
        title={collapsed ? 'Expand' : 'Collapse'}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  )
}

function SessionItem({
  session,
  isActive,
  onClick,
  onRemove,
}: {
  session: ChatSession
  isActive: boolean
  onClick: () => void
  onRemove: () => void
}) {
  const msgCount = session.messages.filter((m) => m.role === 'user').length

  return (
    <motion.div
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.15 }}
      className="group relative"
    >
      <button
        onClick={onClick}
        className={cn(
          'w-full flex items-start gap-2.5 px-2 py-2 rounded-lg text-left transition-colors pr-8',
          isActive
            ? 'bg-blue-50 dark:bg-blue-900/20'
            : 'hover:bg-[var(--bg)]'
        )}
      >
        <MessageSquare
          size={14}
          className={cn('mt-0.5 flex-shrink-0', isActive ? 'text-[var(--brand-blue)]' : 'text-[var(--text-muted)]')}
        />
        <div className="min-w-0 flex-1">
          <p className={cn(
            'text-xs font-medium leading-snug truncate',
            isActive ? 'text-[var(--brand-blue)]' : 'text-[var(--text)]'
          )}>
            {truncate(session.title, 28)}
          </p>
          <div className="flex items-center justify-between mt-0.5">
            <span className="text-[10px] text-[var(--text-subtle)]">
              {relativeTime(session.updatedAt)}
            </span>
            {msgCount > 0 && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-[var(--bg)] text-[var(--text-subtle)] tabular-nums">
                {msgCount}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Per-item remove */}
      <button
        onClick={(e) => { e.stopPropagation(); onRemove() }}
        title="Remove"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 w-6 h-6 rounded-md flex items-center justify-center text-[var(--text-subtle)] hover:text-[var(--danger-red)] hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-150"
      >
        <X size={13} />
      </button>
    </motion.div>
  )
}
