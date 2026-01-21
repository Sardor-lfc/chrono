'use client'

import React from 'react'
import { Message } from '../types'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bot, User } from 'lucide-react'

interface ChatMessageProps {
  message: Message
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}

function processInlineFormatting(text: string): React.ReactNode {
  const parts: React.ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/)
    if (boldMatch && boldMatch.index !== undefined) {
      if (boldMatch.index > 0) {
        parts.push(<span key={key++}>{remaining.slice(0, boldMatch.index)}</span>)
      }
      parts.push(<strong key={key++} className="font-semibold">{boldMatch[1]}</strong>)
      remaining = remaining.slice(boldMatch.index + boldMatch[0].length)
    } else {
      parts.push(<span key={key++}>{remaining}</span>)
      break
    }
  }
  return parts
}

function renderContent(content: string): React.ReactNode {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let inTable = false
  let tableRows: string[][] = []
  let tableHeader: string[] = []

  const renderTable = (key: string | number) => (
    <div key={key} className="overflow-x-auto my-3">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-current/20">
            {tableHeader.map((h, idx) => (
              <th key={idx} className="px-3 py-2 text-left font-semibold">{processInlineFormatting(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableRows.map((row, rowIdx) => (
            <tr key={rowIdx} className="border-b border-current/10">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="px-3 py-2">{processInlineFormatting(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const trimmed = line.trim()

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed.split('|').filter(c => c.trim()).map(c => c.trim())
      if (!inTable) {
        inTable = true
        tableHeader = cells
        tableRows = []
      } else if (trimmed.includes('---')) {
        continue
      } else {
        tableRows.push(cells)
      }
      continue
    } else if (inTable) {
      elements.push(renderTable(i))
      inTable = false
      tableRows = []
      tableHeader = []
    }

    if (trimmed.startsWith('####')) {
      elements.push(
        <h4 key={i} className="font-semibold text-sm mt-3 mb-1">
          {processInlineFormatting(trimmed.replace(/^####\s*/, ''))}
        </h4>
      )
    } else if (trimmed.startsWith('###')) {
      elements.push(
        <h3 key={i} className="font-semibold text-base mt-4 mb-2">
          {processInlineFormatting(trimmed.replace(/^###\s*/, ''))}
        </h3>
      )
    } else if (trimmed.startsWith('##')) {
      elements.push(
        <h2 key={i} className="font-bold text-lg mt-4 mb-2">
          {processInlineFormatting(trimmed.replace(/^##\s*/, ''))}
        </h2>
      )
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      elements.push(
        <li key={i} className="ml-4 list-disc list-inside">
          {processInlineFormatting(trimmed.slice(2))}
        </li>
      )
    } else if (/^\d+\.\s/.test(trimmed)) {
      elements.push(
        <li key={i} className="ml-4 list-decimal list-inside">
          {processInlineFormatting(trimmed.replace(/^\d+\.\s*/, ''))}
        </li>
      )
    } else if (trimmed === '') {
      elements.push(<div key={i} className="h-2" />)
    } else {
      elements.push(
        <p key={i} className="leading-relaxed">
          {processInlineFormatting(trimmed)}
        </p>
      )
    }
  }

  if (inTable && tableHeader.length > 0) {
    elements.push(renderTable('final-table'))
  }

  return elements
}

export function ChatMessage({ message, themeColors }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-3 py-4', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <Avatar className={cn('h-8 w-8 shrink-0', isUser ? 'bg-blue-500' : 'bg-gradient-to-br from-violet-500 to-purple-600')}>
        <AvatarFallback className={cn('text-white', isUser ? 'bg-blue-500' : 'bg-gradient-to-br from-violet-500 to-purple-600')}>
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>

      <div className={cn('flex flex-col max-w-[80%]', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn('rounded-2xl px-4 py-3 text-sm', isUser ? 'rounded-tr-sm' : 'rounded-tl-sm')}
          style={{
            backgroundColor: isUser ? themeColors.primary : themeColors.cardBg,
            color: isUser ? '#ffffff' : themeColors.secondary,
            border: isUser ? 'none' : `1px solid ${themeColors.border}`
          }}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <div className="space-y-1">{renderContent(message.content)}</div>
          )}
        </div>
        <span className="text-xs mt-1" style={{ color: themeColors.secondary, opacity: 0.5 }}>
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  )
}
