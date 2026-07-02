import {
  LayoutDashboard,
  TrendingUp,
  Building2,
  Tag,
  FileText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

interface InsightsLabRailProps {
  collapsed: boolean
  onToggle: () => void
}

const NAV_ITEMS = [
  { to: '/insights', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/insights/spend', label: 'Spend Analytics', icon: TrendingUp, exact: false },
  { to: '/insights/vendors', label: 'Vendor Intelligence', icon: Building2, exact: false },
  { to: '/insights/categories', label: 'Category Intelligence', icon: Tag, exact: false },
  { to: '/insights/contracts', label: 'Contract Lifecycle', icon: FileText, exact: false },
]

export function InsightsLabRail({ collapsed, onToggle }: InsightsLabRailProps) {
  return (
    <aside
      className={cn(
        'flex flex-col bg-[var(--surface)] border-r border-[var(--border)] transition-all duration-200 ease-out relative overflow-hidden',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Section header */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="px-4 pt-5 pb-3"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
              Intelligence
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {collapsed && <div className="h-5" />}

      {/* Nav items */}
      <nav className="flex-1 px-2 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]',
                collapsed && 'justify-center px-0 w-10 h-10 mx-auto'
              )
            }
            title={collapsed ? item.label : undefined}
          >
            {({ isActive }) => (
              <>
                <item.icon
                  size={18}
                  className={cn(
                    'flex-shrink-0',
                    isActive ? 'text-white' : 'text-[var(--text-muted)]'
                  )}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Toggle button */}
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
