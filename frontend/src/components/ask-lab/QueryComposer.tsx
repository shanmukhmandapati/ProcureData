import { useState, useRef, useEffect, useCallback } from 'react'
import { Send, Mic, MicOff, Sparkles } from 'lucide-react'
import { cn } from '../../lib/utils'

// Web Speech API type shim
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
}
interface SpeechRecognitionInstance extends EventTarget {
  lang: string
  interimResults: boolean
  continuous: boolean
  start(): void
  stop(): void
  onresult: ((e: SpeechRecognitionEvent) => void) | null
  onerror: ((e: Event) => void) | null
  onend: (() => void) | null
}
declare const webkitSpeechRecognition: new () => SpeechRecognitionInstance
declare const SpeechRecognition: new () => SpeechRecognitionInstance

function getSpeechRecognition(): SpeechRecognitionInstance | null {
  const Ctor = typeof SpeechRecognition !== 'undefined'
    ? SpeechRecognition
    : typeof webkitSpeechRecognition !== 'undefined'
      ? webkitSpeechRecognition
      : null
  return Ctor ? new Ctor() : null
}

interface QueryComposerProps {
  onSubmit: (query: string) => void
  disabled?: boolean
  placeholder?: string
  autoFocus?: boolean
  initialValue?: string
  className?: string
}

export function QueryComposer({
  onSubmit,
  disabled,
  placeholder = 'Ask a procurement question…',
  autoFocus,
  initialValue,
  className,
}: QueryComposerProps) {
  const [value, setValue] = useState(initialValue ?? '')
  const [listening, setListening] = useState(false)
  const [micUnsupported, setMicUnsupported] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)

  // Auto-resize
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = `${Math.min(ta.scrollHeight, 200)}px`
  }, [value])

  useEffect(() => {
    if (autoFocus) textareaRef.current?.focus()
  }, [autoFocus])

  useEffect(() => {
    if (initialValue) {
      setValue(initialValue)
      textareaRef.current?.focus()
    }
  }, [initialValue])

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    // Stop mic if active before submitting
    recognitionRef.current?.stop()
    onSubmit(trimmed)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }, [value, disabled, onSubmit])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const toggleMic = useCallback(() => {
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const rec = getSpeechRecognition()
    if (!rec) {
      setMicUnsupported(true)
      return
    }

    rec.lang = 'en-US'
    rec.interimResults = true
    rec.continuous = false

    rec.onresult = (e: SpeechRecognitionEvent) => {
      let transcript = ''
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript
      }
      setValue(transcript)
    }

    rec.onerror = () => {
      setListening(false)
    }

    rec.onend = () => {
      setListening(false)
      textareaRef.current?.focus()
    }

    rec.start()
    recognitionRef.current = rec
    setListening(true)
  }, [listening])

  const charCount = value.length

  return (
    <div
      className={cn(
        'relative flex items-end gap-3 px-4 py-3 rounded-2xl border-2 transition-all duration-150',
        'bg-[var(--surface)]',
        listening
          ? 'border-[var(--danger-red)] shadow-lg shadow-red-100/50 dark:shadow-red-900/20'
          : disabled
            ? 'border-[var(--border)] opacity-60'
            : 'border-[var(--border)] focus-within:border-[var(--brand-blue)] focus-within:shadow-lg focus-within:shadow-blue-100/50 dark:focus-within:shadow-blue-900/30',
        className
      )}
    >
      <Sparkles size={18} className="flex-shrink-0 mb-1 text-[var(--brand-blue)]" />

      <div className="flex-1 min-w-0">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={listening ? 'Listening…' : placeholder}
          rows={1}
          className={cn(
            'w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]',
            'outline-none resize-none leading-relaxed min-h-[24px]',
            'disabled:cursor-not-allowed'
          )}
          style={{ height: '24px' }}
        />
        {charCount > 100 && (
          <div className="text-right">
            <span className={cn('text-[10px] tabular-nums', charCount > 400 ? 'text-[var(--danger-red)]' : 'text-[var(--text-subtle)]')}>
              {charCount}/500
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0 mb-0.5">
        {/* Mic button */}
        {!micUnsupported && (
          <button
            type="button"
            onClick={toggleMic}
            disabled={disabled}
            title={listening ? 'Stop listening' : 'Voice input'}
            className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 disabled:opacity-40',
              listening
                ? 'text-[var(--danger-red)] bg-red-50 dark:bg-red-900/20 animate-pulse'
                : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg)]'
            )}
          >
            {listening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>
        )}

        {/* Send button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150',
            value.trim() && !disabled
              ? 'bg-[var(--brand-blue)] text-white hover:bg-blue-700 shadow-sm hover:shadow-md'
              : 'bg-[var(--bg)] text-[var(--text-subtle)] cursor-not-allowed'
          )}
          title="Send (Enter)"
        >
          <Send size={16} className={value.trim() && !disabled ? 'translate-x-px' : ''} />
        </button>
      </div>
    </div>
  )
}
