import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { TopBar } from './TopBar'
import { AskLabRail } from './AskLabRail'
import { InsightsLabRail } from './InsightsLabRail'
import { CommandPalette } from '../shared/CommandPalette'
import { AskLab } from '../ask-lab/AskLab'
import { InsightsLab } from '../insights-lab/InsightsLab'
import { useTheme } from '../../hooks/useTheme'
import { ChatProvider } from '../../lib/chat-context'

function AppShellInner() {
  const location = useLocation()
  const { isDark, toggleTheme } = useTheme()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [activeSessionId, setActiveSessionId] = useState<string | undefined>()
  const [pendingAskQuery, setPendingAskQuery] = useState<string | undefined>()
  const [chatKey, setChatKey] = useState(0)

  const isAskLab = location.pathname.startsWith('/ask')
  const isInsightsLab = location.pathname.startsWith('/insights')

  // ⌘K handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleAskQuery = useCallback((query: string) => {
    setPendingAskQuery(query)
  }, [])

  const handleNewChat = useCallback(() => {
    setActiveSessionId(undefined)
    setChatKey((k) => k + 1)
  }, [])

  // Load a past session — remount AskLab with the chosen session
  const handleSelectSession = useCallback((id: string) => {
    setActiveSessionId(id)
    setChatKey((k) => k + 1)
  }, [])

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[var(--bg)]">
      <TopBar
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <div className="flex flex-1 overflow-hidden">
        {isAskLab && (
          <AskLabRail
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed((v) => !v)}
            activeSessionId={activeSessionId}
            onSelectSession={handleSelectSession}
            onNewChat={handleNewChat}
          />
        )}
        {isInsightsLab && (
          <InsightsLabRail
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed((v) => !v)}
          />
        )}

        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<Navigate to="/ask" replace />} />
            <Route
              path="/ask"
              element={
                <AskLab
                  key={chatKey}
                  pendingQuery={pendingAskQuery}
                  onQueryConsumed={() => setPendingAskQuery(undefined)}
                  onNewChat={handleNewChat}
                  initialSessionId={activeSessionId}
                />
              }
            />
            <Route path="/insights/*" element={<InsightsLab />} />
          </Routes>
        </main>
      </div>

      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onAskQuery={handleAskQuery}
      />
    </div>
  )
}

export function AppShell() {
  return (
    <ChatProvider>
      <AppShellInner />
    </ChatProvider>
  )
}
