import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { ChatSession } from './types'

interface ChatContextValue {
  sessions: ChatSession[]
  upsertSession: (session: ChatSession) => void
  removeSession: (id: string) => void
  clearAllSessions: () => void
  getSession: (id: string) => ChatSession | undefined
}

const ChatContext = createContext<ChatContextValue | null>(null)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([])

  const upsertSession = useCallback((session: ChatSession) => {
    setSessions((prev) => {
      const idx = prev.findIndex((s) => s.id === session.id)
      if (idx >= 0) {
        const updated = [...prev]
        updated[idx] = session
        return updated
      }
      return [session, ...prev]
    })
  }, [])

  const removeSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const clearAllSessions = useCallback(() => setSessions([]), [])

  const getSession = useCallback(
    (id: string) => sessions.find((s) => s.id === id),
    [sessions]
  )

  return (
    <ChatContext.Provider value={{ sessions, upsertSession, removeSession, clearAllSessions, getSession }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChatContext() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChatContext must be inside ChatProvider')
  return ctx
}
