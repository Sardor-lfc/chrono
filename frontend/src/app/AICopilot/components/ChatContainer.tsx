'use client'

import React, { useRef, useEffect } from 'react'
import { Message, SuggestedQuestion } from '../types'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { SuggestedQuestions } from './SuggestedQuestions'
import { TypingIndicator } from './TypingIndicator'
import { ScrollArea } from '@/components/ui/scroll-area'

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
  const scrollRef = useRef<HTMLDivElement>(null)
  const showSuggestions = messages.length <= 1

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  return (
    <div className="flex flex-col h-full">
      <ScrollArea ref={scrollRef} className="flex-1 px-6" style={{ backgroundColor: themeColors.background }}>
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
      </ScrollArea>

      <div className="px-6 py-3 shrink-0">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={onSendMessage} disabled={isTyping} themeColors={themeColors} />
        </div>
      </div>
    </div>
  )
}
