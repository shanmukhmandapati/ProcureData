import { useState } from 'react'
import { Copy, Download, ExternalLink, ThumbsUp, ThumbsDown, Calendar, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { ConfidencePill } from '../shared/ConfidencePill'
import { SourceExpander } from '../shared/SourceExpander'
import { InlineViz } from './InlineViz'
import type { AnswerMeta } from '../../lib/types'

interface AnswerCardProps {
  content: string
  meta: AnswerMeta
  isStreaming?: boolean
  onFollowUp?: (question: string) => void
  className?: string
}

function renderContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[A-Za-z]+[¹²³⁴⁵]\])/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-[var(--text)]">{part.slice(2, -2)}</strong>
    }
    if (/^\[[A-Za-z]+[¹²³⁴⁵]\]$/.test(part)) {
      return (
        <sup key={i} className="inline-flex items-center px-1 py-0.5 mx-0.5 rounded text-[10px] font-semibold bg-blue-50 dark:bg-blue-900/30 text-[var(--brand-blue)] cursor-pointer hover:bg-blue-100">
          {part}
        </sup>
      )
    }
    return part
  })
}

export function AnswerCard({ content, meta, isStreaming, onFollowUp, className }: AnswerCardProps) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
  const navigate = useNavigate()

  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleExport = () => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'procurement-insight.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleThumbsDown = () => {
    setFeedback('down')
    setFeedbackSubmitted(false)
  }

  const handleFeedbackSubmit = () => {
    setFeedbackSubmitted(true)
    setFeedbackText('')
  }

  const handleFeedbackCancel = () => {
    setFeedback(null)
    setFeedbackText('')
  }

  const paragraphs = content.split('\n\n').filter(Boolean)
  const followUps = meta.followUpQuestions ?? []

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn('card p-5', className)}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <ConfidencePill level={meta.confidence} />
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-subtle)]">
          <Calendar size={11} />
          <span>{meta.freshness}</span>
        </div>
      </div>

      {/* Answer text */}
      <div className={cn('text-sm text-[var(--text)] leading-relaxed space-y-3', isStreaming && 'streaming-cursor')}>
        {paragraphs.map((para, i) => {
          if (para.startsWith('**') && para.endsWith('**')) {
            return <p key={i} className="font-semibold text-[var(--text)]">{renderContent(para)}</p>
          }
          if (para.startsWith('- ') || para.includes('\n- ')) {
            const lines = para.split('\n').filter(Boolean)
            return (
              <ul key={i} className="space-y-1 pl-4">
                {lines.map((line, j) => (
                  <li key={j} className="list-disc list-outside text-sm">
                    {renderContent(line.replace(/^- /, '').replace(/^\d+\. /, ''))}
                  </li>
                ))}
              </ul>
            )
          }
          return <p key={i}>{renderContent(para)}</p>
        })}
      </div>

      {/* Inline viz */}
      {meta.viz && meta.viz.type !== 'none' && (
        <div className="mt-4">
          <InlineViz viz={meta.viz} />
        </div>
      )}

      {/* Sources */}
      <div className="mt-4 pt-4 border-t border-[var(--border)]">
        <SourceExpander sources={meta.sources} />
      </div>

      {/* Action row */}
      <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <ActionButton onClick={handleCopy} title="Copy to clipboard">
            <Copy size={14} />
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </ActionButton>
          <ActionButton onClick={handleExport} title="Export as text">
            <Download size={14} />
            <span>Export</span>
          </ActionButton>
          <ActionButton onClick={() => navigate('/insights')} title="Open in Insights Lab">
            <ExternalLink size={14} />
            <span className="hidden sm:inline">Insights Lab</span>
          </ActionButton>
        </div>

        <div className="flex items-center gap-1">
          <span className="text-xs text-[var(--text-subtle)] mr-1">Helpful?</span>
          <button
            onClick={() => setFeedback('up')}
            className={cn(
              'w-7 h-7 rounded-lg flex items-center justify-center transition-colors',
              feedback === 'up'
                ? 'bg-green-50 text-green-600 dark:bg-green-900/20'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg)]'
            )}
          >
            <ThumbsUp size={14} />
          </button>
          <button
            onClick={handleThumbsDown}
            className={cn(
              'w-7 h-7 rounded-lg flex items-center justify-center transition-colors',
              feedback === 'down'
                ? 'bg-red-50 text-red-600 dark:bg-red-900/20'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg)]'
            )}
          >
            <ThumbsDown size={14} />
          </button>
        </div>
      </div>

      {/* Thumbs-down feedback box */}
      <AnimatePresence>
        {feedback === 'down' && !feedbackSubmitted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-3 overflow-hidden"
          >
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
              <p className="text-xs font-medium text-[var(--text)] mb-2">
                What could be improved?
              </p>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Tell us what was wrong or missing…"
                rows={3}
                className="w-full text-xs text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] rounded-lg px-3 py-2 outline-none resize-none placeholder:text-[var(--text-subtle)] focus:border-[var(--brand-blue)] transition-colors"
              />
              <div className="flex justify-end gap-2 mt-2">
                <button
                  onClick={handleFeedbackCancel}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--surface)] border border-[var(--border)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFeedbackSubmit}
                  disabled={!feedbackText.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--brand-blue)] text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Submit
                </button>
              </div>
            </div>
          </motion.div>
        )}
        {feedback === 'down' && feedbackSubmitted && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-xs text-[var(--text-muted)] text-center"
          >
            Thanks for your feedback — it helps us improve.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Follow-up questions — only shown after streaming completes */}
      <AnimatePresence>
        {!isStreaming && followUps.length > 0 && onFollowUp && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut', delay: 0.1 }}
            className="mt-4 pt-4 border-t border-[var(--border)]"
          >
            <div className="flex items-center gap-1.5 mb-2.5">
              <Sparkles size={12} className="text-[var(--brand-blue)]" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                Try asking next
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {followUps.map((q) => (
                <button
                  key={q}
                  onClick={() => onFollowUp(q)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function ActionButton({
  onClick,
  title,
  children,
}: {
  onClick: () => void
  title: string
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)] transition-colors border border-transparent hover:border-[var(--border)]"
    >
      {children}
    </button>
  )
}
