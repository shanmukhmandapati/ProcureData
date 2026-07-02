import { useNavigate, useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { ThemeToggle } from '../shared/ThemeToggle'

interface TopBarProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function TopBar({ isDark, onToggleTheme }: TopBarProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const isAsk = location.pathname.startsWith('/ask')
  const isInsights = location.pathname.startsWith('/insights')

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-[var(--surface)] border-b border-[var(--border)] z-40 sticky top-0">
      {/* Left: Logo + Tab switcher */}
      <div className="flex items-center gap-6 select-none">
        <span className="font-bold text-base text-[var(--brand-navy)] dark:text-white tracking-tight">
          ProcureData
        </span>

        {/* Tab switcher — inline with logo */}
        <div className="flex items-center bg-[var(--bg)] rounded-full p-1">
          <button
            onClick={() => navigate('/ask')}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150',
              isAsk
                ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            )}
          >
            Ask Lab
          </button>
          <button
            onClick={() => navigate('/insights')}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150',
              isInsights
                ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            )}
          >
            Insights Lab
          </button>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 justify-end">
        {/* Theme toggle */}
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

        {/* Profile */}
        <div className="flex items-center gap-2 pl-2 ml-1 border-l border-[var(--border)]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-[var(--brand-navy)] flex items-center justify-center text-white text-xs font-semibold">
            SR
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-medium text-[var(--text)]">Shanmukh</span>
          </div>
        </div>
      </div>
    </header>
  )
}
