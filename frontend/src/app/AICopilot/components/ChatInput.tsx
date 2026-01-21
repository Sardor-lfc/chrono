'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Send, Mic, Sparkles } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

export function ChatInput({ onSend, disabled, themeColors }: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!textareaRef.current) return
    textareaRef.current.style.height = 'auto'
    textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 100) + 'px'
  }, [value])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const hasValue = value.trim().length > 0

  return (
    <form onSubmit={handleSubmit}>
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-xl border"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about your projects, team, or tasks..."
          disabled={disabled}
          rows={1}
          className="flex-1 resize-none bg-transparent border-0 focus:outline-none focus:ring-0 text-sm disabled:opacity-50 py-1"
          style={{ minHeight: '20px', maxHeight: '100px', color: themeColors.secondary }}
        />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-full opacity-50 hover:opacity-100 transition-opacity shrink-0"
          style={{ color: themeColors.secondary }}
          disabled={disabled}
        >
          <Mic className="h-3.5 w-3.5" />
        </Button>

        <Button
          type="submit"
          size="icon"
          disabled={!hasValue || disabled}
          className="h-7 w-7 rounded-full transition-all duration-200 disabled:opacity-30 shrink-0"
          style={{
            backgroundColor: hasValue ? themeColors.primary : 'transparent',
            color: hasValue ? '#fff' : themeColors.secondary,
            border: hasValue ? 'none' : `1px solid ${themeColors.border}`
          }}
        >
          {disabled ? <Sparkles className="h-3.5 w-3.5 animate-pulse" /> : <Send className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </form>
  )
}
