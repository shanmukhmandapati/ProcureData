import { Sun, Moon } from 'lucide-react'
import { cn } from '../../lib/utils'

interface ThemeToggleProps {
  isDark: boolean
  onToggle: () => void
  className?: string
}

export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative inline-flex items-center justify-center w-9 h-9 rounded-lg',
        'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg)]',
        'transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-[var(--brand-blue)] focus-visible:outline-offset-2',
        className
      )}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun size={18} className="text-amber-400" />
      ) : (
        <Moon size={18} />
      )}
    </button>
  )
}
