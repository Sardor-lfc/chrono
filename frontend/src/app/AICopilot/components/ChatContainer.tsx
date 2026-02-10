'use client'

import React, { useRef, useEffect } from 'react'
import { Message, SuggestedQuestion } from '../types'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { SuggestedQuestions } from './SuggestedQuestions'
import { TypingIndicator } from './TypingIndicator'

interface ChatContainerProps {
  messages: Message[]
  isTyping: boolean
  suggestedQuestions: SuggestedQuestion[]
  onSendMessage: (message: string) => void
  onSelectQuestion: (question: string) => void
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

export function ChatContainer({
  messages,
  isTyping,
  suggestedQuestions,
  onSendMessage,
  onSelectQuestion,
  themeColors
}: ChatContainerProps) {
  // use a plain div with overflow instead of Radix ScrollArea
  // so we can reliably control scrollTop
  const scrollRef = useRef<HTMLDivElement>(null)
  const showSuggestions = messages.length <= 1

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ backgroundColor: themeColors.background }}>
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-6"
        style={{ backgroundColor: themeColors.background }}
      >
        <div className="max-w-3xl mx-auto py-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} themeColors={themeColors} />
          ))}

          {isTyping && <TypingIndicator themeColors={themeColors} />}

          {showSuggestions && !isTyping && (
            <div className="mt-6">
              <SuggestedQuestions questions={suggestedQuestions} onSelect={onSelectQuestion} themeColors={themeColors} />
            </div>
          )}
        </div>
      </div>

      <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 shrink-0" style={{ backgroundColor: themeColors.background }}>
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={onSendMessage} disabled={isTyping} themeColors={themeColors} />
        </div>
      </div>
    </div>
  )
}
