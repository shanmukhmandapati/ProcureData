import { useState, useCallback, useRef } from 'react'
import { generateId, sleep } from '../lib/utils'
import { useChatContext } from '../lib/chat-context'
import type {
  ChatMessage,
  ChatSession,
  ProgressStep,
  AnswerMeta,
  InlineVizData,
} from '../lib/types'
import {
  MOCK_ANSWER_TOP_VENDORS,
  MOCK_ANSWER_OFF_CONTRACT,
  MOCK_ANSWER_CONSOLIDATION,
  MOCK_ANSWER_JAVA_SERVICES,
  SEED_SUPPLIERS,
} from '../lib/seed-data'

const PROGRESS_STEPS: ProgressStep[] = [
  'Understanding',
  'Planning',
  'Consulting Spend Data',
  'Consulting Supplier Master',
  'Synthesising',
]

function detectQueryType(q: string): 'top-vendors' | 'off-contract' | 'consolidation' | 'java' | 'generic' {
  const lower = q.toLowerCase()
  if (lower.includes('top') && (lower.includes('vendor') || lower.includes('supplier') || lower.includes('oem'))) return 'top-vendors'
  if (lower.includes('off contract') || lower.includes('buying off') || lower.includes('uncontracted')) return 'off-contract'
  if (lower.includes('same thing') || lower.includes('consolidat') || lower.includes('overlap')) return 'consolidation'
  if (lower.includes('java')) return 'java'
  return 'generic'
}

function buildTopVendorViz(): InlineVizData {
  return {
    type: 'bar-list',
    title: 'Top 5 Suppliers by Spend',
    barList: SEED_SUPPLIERS.slice(0, 5).map((s) => ({
      label: s.name,
      value: s.spend,
      formatted: `$${(s.spend / 1_000_000).toFixed(1)}M`,
    })),
  }
}

function buildConsolidationViz(): InlineVizData {
  return {
    type: 'table',
    title: 'Consolidation Opportunities',
    table: {
      columns: [
        { key: 'opportunity', label: 'Opportunity', align: 'left' },
        { key: 'suppliers', label: 'Suppliers', align: 'left' },
        { key: 'combined', label: 'Combined Spend', align: 'right' },
        { key: 'saving', label: 'Est. Saving', align: 'right' },
      ],
      rows: [
        { opportunity: 'Ingram Micro Global', suppliers: 'Inc + EMEA', combined: '$25.6M', saving: '$1.2–1.8M' },
        { opportunity: 'IT Hardware Distributors', suppliers: '4 entities', combined: '$75.4M', saving: '$0.6–1.2M' },
        { opportunity: 'EMEA Distribution Overlap', suppliers: 'Westcon + Ingram', combined: '$18.3M', saving: '$0.3–0.8M' },
      ],
    },
  }
}

const FOLLOW_UP_MAP: Record<string, string[]> = {
  'top-vendors': [
    'Which of these vendors have contracts expiring soon?',
    'Show Microsoft spend trend over the last 12 months',
    'Are any of these vendors flagged as high risk?',
    'Which top vendors have off-contract purchases?',
    'Can we consolidate any of these suppliers?',
  ],
  'off-contract': [
    'What is the total off-contract spend value globally?',
    'Which categories have the highest off-contract exposure?',
    'Show me contracts expiring in the next 6 months',
    'Which vendors have no active contract at all?',
    'What approval was in place for these off-contract purchases?',
  ],
  'consolidation': [
    'What savings could we achieve by consolidating Ingram Micro?',
    'Which consolidation opportunity has the fastest payback?',
    'Show me SKU overlap between TD SYNNEX and Arrow',
    'How many POs would be impacted by consolidation?',
    'Which regions have the most distributor overlap?',
  ],
  'java': [
    'What is the total spend on JAVA services this year?',
    'Are all JAVA service vendors on contract?',
    'Which regions have JAVA services coverage gaps?',
    'Show me the approved vendor list for IT Services',
    'How does JAVA services spend compare to last year?',
  ],
  'generic': [
    'Break this down by region',
    'Show me the trend over the last 12 months',
    'Which vendors are driving this spend?',
    'Are there active contracts covering this area?',
    'What is the off-contract exposure here?',
  ],
}

function buildAnswerMeta(queryType: string, _region?: string): AnswerMeta {
  return {
    confidence: queryType === 'generic' ? 'Medium' : 'High',
    freshness: 'Data as of Jan 2025',
    sources: [
      { name: 'Spend Lake', type: 'spend', records: 18406, coverage: '100%' },
      { name: 'Supplier Master', type: 'supplier', records: 214, coverage: '98%' },
      { name: 'Contract Intelligence', type: 'contract', records: 5, coverage: '94%' },
    ],
    viz: queryType === 'top-vendors' ? buildTopVendorViz()
      : queryType === 'consolidation' ? buildConsolidationViz()
      : undefined,
    citations: [
      { label: 'Spend', index: 1, source: 'Spend Lake — FY2024 PO data' },
      { label: 'Contract', index: 2, source: 'Contract Intelligence — Active contracts' },
      { label: 'Supplier', index: 3, source: 'Supplier Master — Approved vendors' },
    ],
    followUpQuestions: FOLLOW_UP_MAP[queryType] ?? FOLLOW_UP_MAP['generic'],
  }
}

function getAnswerText(queryType: string, region?: string): string {
  switch (queryType) {
    case 'top-vendors': return MOCK_ANSWER_TOP_VENDORS
    case 'off-contract': return MOCK_ANSWER_OFF_CONTRACT.replace(/{REGION}/g, region ?? 'Global')
    case 'consolidation': return MOCK_ANSWER_CONSOLIDATION
    case 'java': return MOCK_ANSWER_JAVA_SERVICES
    default: return `I've analysed your procurement data.\n\nTotal spend across all categories stands at **$215.3M** for the current fiscal year. The top spending areas are IT Hardware ($58.4M), Software & Licensing ($42.1M), and IT Services ($36.8M).\n\nFor a more specific answer, please clarify which category or supplier you'd like to focus on.`
  }
}

interface UseAskOptions {
  initialSession?: ChatSession
}

export function useAsk(options?: UseAskOptions) {
  const { upsertSession, removeSession } = useChatContext()

  const [session, setSession] = useState<ChatSession | null>(options?.initialSession ?? null)
  const [isLoading, setIsLoading] = useState(false)
  const [currentProgress, setCurrentProgress] = useState<ProgressStep | null>(null)
  const [completedSteps, setCompletedSteps] = useState<ProgressStep[]>([])
  const abortRef = useRef<boolean>(false)

  // ref so streaming closures can access latest session without stale closure
  const sessionRef = useRef<ChatSession | null>(session)
  sessionRef.current = session

  const streamText = useCallback(async (
    text: string,
    onUpdate: (partial: string) => void
  ) => {
    let current = ''
    for (let i = 0; i < text.length; i++) {
      if (abortRef.current) break
      current += text[i]
      onUpdate(current)
      await sleep(12)
    }
  }, [])

  const sendMessage = useCallback(async (query: string, clarifyAnswer?: string) => {
    if (!query.trim() && !clarifyAnswer) return
    abortRef.current = false

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      type: 'text',
      content: clarifyAnswer ? `Region: ${clarifyAnswer}` : query,
      timestamp: new Date(),
    }

    const baseSession = sessionRef.current
    const activeSession: ChatSession = baseSession ?? {
      id: generateId(),
      title: query.slice(0, 50),
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const sessionWithUser: ChatSession = {
      ...activeSession,
      messages: [...activeSession.messages, userMsg],
      updatedAt: new Date(),
    }

    setSession(sessionWithUser)
    // Sync to context so the rail shows the new session immediately
    upsertSession(sessionWithUser)

    setIsLoading(true)
    setCurrentProgress(null)
    setCompletedSteps([])

    const firstQuery = baseSession?.messages[0]?.content ?? query
    const queryType = detectQueryType(clarifyAnswer ? firstQuery : query)
    const needsClarify = queryType === 'off-contract' && !clarifyAnswer

    try {
      await sleep(300)
      if (abortRef.current) return
      setCurrentProgress('Understanding')

      if (needsClarify) {
        await sleep(400)
        if (abortRef.current) return
        setCompletedSteps(['Understanding'])
        setCurrentProgress('Clarifying')

        const clarifyMsg: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          type: 'clarify',
          content: '',
          timestamp: new Date(),
          clarify: {
            question: 'Which region would you like to analyse for off-contract spend?',
            options: [
              { label: 'EMEA', value: 'EMEA' },
              { label: 'APAC', value: 'APAC' },
              { label: 'Americas', value: 'Americas' },
              { label: 'Global', value: 'Global' },
            ],
          },
        }

        setSession((prev) => {
          if (!prev) return prev
          const updated = { ...prev, messages: [...prev.messages, clarifyMsg], updatedAt: new Date() }
          upsertSession(updated)
          return updated
        })
        setIsLoading(false)
        setCurrentProgress(null)
        return
      }

      await sleep(500)
      if (abortRef.current) return
      setCompletedSteps(['Understanding'])
      setCurrentProgress('Planning')

      await sleep(800)
      if (abortRef.current) return
      setCompletedSteps(['Understanding', 'Planning'])
      setCurrentProgress('Consulting Spend Data')

      await sleep(1100)
      if (abortRef.current) return
      setCompletedSteps(['Understanding', 'Planning', 'Consulting Spend Data'])
      setCurrentProgress('Consulting Supplier Master')

      await sleep(1400)
      if (abortRef.current) return
      setCompletedSteps(['Understanding', 'Planning', 'Consulting Spend Data', 'Consulting Supplier Master'])
      setCurrentProgress('Synthesising')

      await sleep(400)
      if (abortRef.current) return

      const answerText = getAnswerText(
        queryType,
        clarifyAnswer ?? (sessionRef.current?.messages.find((m) => m.type === 'clarify') ? 'Global' : undefined)
      )
      const meta = buildAnswerMeta(queryType, clarifyAnswer)
      const answerMsgId = generateId()

      const streamingMsg: ChatMessage = {
        id: answerMsgId,
        role: 'assistant',
        type: 'answer',
        content: '',
        timestamp: new Date(),
        meta,
        isStreaming: true,
      }

      setSession((prev) => {
        if (!prev) return prev
        return { ...prev, messages: [...prev.messages, streamingMsg], updatedAt: new Date() }
      })

      setCompletedSteps(PROGRESS_STEPS.slice(0, -1))
      setCurrentProgress(null)

      // Stream character by character (local state only — don't sync to context during streaming)
      await streamText(answerText, (partial) => {
        setSession((prev) => {
          if (!prev) return prev
          return {
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === answerMsgId ? { ...m, content: partial } : m
            ),
          }
        })
      })

      // Streaming done — mark complete and sync final state to context
      setSession((prev) => {
        if (!prev) return prev
        const finalSession = {
          ...prev,
          messages: prev.messages.map((m) =>
            m.id === answerMsgId ? { ...m, isStreaming: false } : m
          ),
          updatedAt: new Date(),
        }
        upsertSession(finalSession)
        return finalSession
      })

      setCompletedSteps(PROGRESS_STEPS)
    } finally {
      setIsLoading(false)
      setCurrentProgress(null)
    }
  }, [upsertSession, streamText])

  const handleClarifyAnswer = useCallback(
    (answer: string) => {
      const originalQuery = sessionRef.current?.messages[0]?.content ?? ''
      sendMessage(originalQuery, answer)
    },
    [sendMessage]
  )

  const startNewChat = useCallback(() => {
    abortRef.current = true
    setSession(null)
    setIsLoading(false)
    setCurrentProgress(null)
    setCompletedSteps([])
  }, [])

  const removeMessage = useCallback((id: string) => {
    setSession((prev) => {
      if (!prev) return prev
      const updated = { ...prev, messages: prev.messages.filter((m) => m.id !== id) }
      upsertSession(updated)
      return updated
    })
  }, [upsertSession])

  const clearAllMessages = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev
      const updated = { ...prev, messages: [] }
      upsertSession(updated)
      return updated
    })
  }, [upsertSession])

  const deleteSession = useCallback(() => {
    if (sessionRef.current) removeSession(sessionRef.current.id)
    startNewChat()
  }, [removeSession, startNewChat])

  return {
    session,
    isLoading,
    currentProgress,
    completedSteps,
    sendMessage,
    handleClarifyAnswer,
    startNewChat,
    removeMessage,
    clearAllMessages,
    deleteSession,
    hasSession: session !== null,
    progressSteps: PROGRESS_STEPS,
  }
}
