import { useEffect, useState, useRef, useCallback } from 'react'
import { Search, Clock, Navigation, Sparkles, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface CommandItem {
  id: string
  group: 'recent' | 'navigation' | 'ai'
  label: string
  description?: string
  action: string
  shortcut?: string
}

const ALL_COMMANDS: CommandItem[] = [
  // Navigation
  { id: 'nav-ask', group: 'navigation', label: 'Ask Lab', description: 'Open AI procurement assistant', action: '/ask', shortcut: '⌘1' },
  { id: 'nav-overview', group: 'navigation', label: 'Command Centre', description: 'Insights overview dashboard', action: '/insights', shortcut: '⌘2' },
  { id: 'nav-spend', group: 'navigation', label: 'Spend Analytics', description: 'Spend trend and breakdown', action: '/insights/spend' },
  { id: 'nav-vendors', group: 'navigation', label: 'Vendor Intelligence', description: 'Supplier performance and risk', action: '/insights/vendors' },
  { id: 'nav-categories', group: 'navigation', label: 'Category Intelligence', description: 'Category taxonomy and coverage', action: '/insights/categories' },
  { id: 'nav-contracts', group: 'navigation', label: 'Contract Lifecycle', description: 'Contract register and renewals', action: '/insights/contracts' },
  // AI
  { id: 'ai-top-vendors', group: 'ai', label: 'Top 5 OEMs by spend', description: 'Ask AI about top vendors', action: 'ask:Who were our top 5 OEMs in the last 18 months?' },
  { id: 'ai-off-contract', group: 'ai', label: 'Off-contract spend check', description: 'Find uncontracted purchases', action: 'ask:Are we buying off contract?' },
  { id: 'ai-consolidation', group: 'ai', label: 'Vendor consolidation', description: 'Which vendors overlap?', action: 'ask:Which vendors are doing the same thing?' },
  { id: 'ai-java', group: 'ai', label: 'JAVA services vendor', description: 'Do we have JAVA coverage?', action: 'ask:Do we have a vendor for JAVA services?' },
  // Recent
  { id: 'rec-001', group: 'recent', label: 'Top vendors by spend globally', action: 'ask:Top vendors by spend globally' },
  { id: 'rec-002', group: 'recent', label: 'IT category contract coverage', action: 'ask:IT category contract coverage' },
  { id: 'rec-003', group: 'recent', label: 'Contracts expiring Q3 2025', action: 'ask:Contracts expiring Q3 2025' },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onAskQuery?: (query: string) => void
}

const GROUP_LABELS = {
  recent: { label: 'Recent Queries', icon: Clock },
  navigation: { label: 'Navigation', icon: Navigation },
  ai: { label: 'Ask AI', icon: Sparkles },
}

export function CommandPalette({ open, onClose, onAskQuery }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const filtered = query.trim()
    ? ALL_COMMANDS.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase())
      )
    : ALL_COMMANDS

  const groups = (['recent', 'navigation', 'ai'] as const).reduce<Record<string, CommandItem[]>>(
    (acc, g) => {
      const items = filtered.filter((c) => c.group === g)
      if (items.length > 0) acc[g] = items
      return acc
    },
    {}
  )

  const flatFiltered = Object.values(groups).flat()

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
    }
  }, [open])

  const execute = useCallback(
    (item: CommandItem) => {
      if (item.action.startsWith('ask:')) {
        const q = item.action.slice(4)
        navigate('/ask')
        onAskQuery?.(q)
      } else {
        navigate(item.action)
      }
      onClose()
    },
    [navigate, onClose, onAskQuery]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, flatFiltered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const item = flatFiltered[activeIndex]
        if (item) execute(item)
      } else if (e.key === 'Escape') {
        onClose()
      }
    },
    [flatFiltered, activeIndex, execute, onClose]
  )

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative w-full max-w-xl mx-4 card overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
              <Search size={18} className="text-[var(--text-muted)] flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, pages, ask AI…"
                className="flex-1 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] outline-none"
              />
              <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {Object.entries(groups).map(([groupKey, items]) => {
                const { label, icon: GroupIcon } = GROUP_LABELS[groupKey as keyof typeof GROUP_LABELS]
                return (
                  <div key={groupKey} className="mb-1">
                    <div className="flex items-center gap-2 px-4 py-1.5">
                      <GroupIcon size={11} className="text-[var(--text-subtle)]" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                        {label}
                      </span>
                    </div>
                    {items.map((item) => {
                      const globalIdx = flatFiltered.indexOf(item)
                      const isActive = globalIdx === activeIndex
                      return (
                        <button
                          key={item.id}
                          onClick={() => execute(item)}
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          className={cn(
                            'w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors',
                            isActive && 'bg-[var(--brand-blue)] text-white'
                          )}
                        >
                          <div className="min-w-0">
                            <p className={cn('text-sm font-medium truncate', isActive ? 'text-white' : 'text-[var(--text)]')}>
                              {item.label}
                            </p>
                            {item.description && (
                              <p className={cn('text-xs truncate mt-0.5', isActive ? 'text-blue-100' : 'text-[var(--text-muted)]')}>
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {item.shortcut && (
                              <span className={cn('text-xs px-1.5 py-0.5 rounded font-mono', isActive ? 'bg-blue-600 text-white' : 'bg-[var(--bg)] text-[var(--text-muted)]')}>
                                {item.shortcut}
                              </span>
                            )}
                            <ArrowRight size={14} className={isActive ? 'text-white' : 'text-[var(--text-subtle)]'} />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )
              })}

              {flatFiltered.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                  No results for "{query}"
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 px-4 py-2 border-t border-[var(--border)] bg-[var(--bg)]">
              <div className="flex items-center gap-3 text-[10px] text-[var(--text-subtle)]">
                <span><kbd className="font-mono">↑↓</kbd> Navigate</span>
                <span><kbd className="font-mono">↵</kbd> Select</span>
                <span><kbd className="font-mono">Esc</kbd> Close</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
