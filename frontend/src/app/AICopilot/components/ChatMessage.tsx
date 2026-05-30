'use client'

import React from 'react'
import ReactMarkdown from 'react-markdown'
import { Message } from '../types'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bot, User, Check } from 'lucide-react'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface ChatMessageProps {
  message: Message
  themeColors: ThemeColors
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}

export function ChatMessage({ message, themeColors }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-2 sm:gap-3 py-3 sm:py-4', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <Avatar
        className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
        style={{ backgroundColor: isUser ? themeColors.primary : themeColors.accent }}
      >
        <AvatarFallback
          className="text-white"
          style={{ backgroundColor: isUser ? themeColors.primary : themeColors.accent }}
        >
          {isUser ? <User className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Bot className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
        </AvatarFallback>
      </Avatar>

      <div className={cn('flex flex-col max-w-[85%] sm:max-w-[80%]', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn('rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 text-sm', isUser ? 'rounded-tr-sm' : 'rounded-tl-sm')}
          style={{
            backgroundColor: isUser ? themeColors.primary : themeColors.cardBg,
            color: isUser ? '#ffffff' : themeColors.secondary,
            border: isUser ? 'none' : `1px solid ${themeColors.border}`
          }}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <div className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
              <ReactMarkdown
                components={{
                  h2: ({ children }) => <h2 className="font-bold text-lg mt-4 mb-2">{children}</h2>,
                  h3: ({ children }) => <h3 className="font-semibold text-base mt-4 mb-2">{children}</h3>,
                  h4: ({ children }) => <h4 className="font-semibold text-sm mt-3 mb-1">{children}</h4>,
                  p: ({ children }) => <p className="leading-relaxed mb-2">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc list-inside ml-2 mb-2">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal list-inside ml-2 mb-2">{children}</ol>,
                  li: ({ children }) => <li className="mb-0.5">{children}</li>,
                  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                  table: ({ children }) => (
                    <div className="overflow-x-auto my-3">
                      <table className="min-w-full text-sm border-collapse">{children}</table>
                    </div>
                  ),
                  th: ({ children }) => <th className="px-3 py-2 text-left font-semibold border-b border-current/20">{children}</th>,
                  td: ({ children }) => <td className="px-3 py-2 border-b border-current/10">{children}</td>,
                  code: ({ children }) => (
                    <code className="px-1.5 py-0.5 rounded text-xs bg-black/10">{children}</code>
                  ),
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
                      {children}
                    </a>
                  )
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && message.actions && message.actions.length > 0 && (
          <div className="flex flex-col gap-1.5 mt-2 w-full">
            {message.actions.map((action, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-xs rounded-lg px-2.5 py-1.5"
                style={{ backgroundColor: themeColors.accent + '15', color: themeColors.primary }}
              >
                <span
                  className="flex items-center justify-center h-4 w-4 rounded-full shrink-0"
                  style={{ backgroundColor: themeColors.accent }}
                >
                  <Check className="h-2.5 w-2.5 text-white" />
                </span>
                {action.summary}
              </div>
            ))}
          </div>
        )}

        <span className="text-xs mt-1" style={{ color: themeColors.secondary, opacity: 0.5 }}>
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  )
}
