'use client'

import { useState, useCallback } from 'react'
import { Message } from '../types'
import { initialMessages, mockResponses } from '../mockData'

function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

function detectResponseType(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('risk') || lower.includes('deadline') || lower.includes('behind')) return 'risk'
  if (lower.includes('overload') || lower.includes('workload') || lower.includes('capacity')) return 'overloaded'
  if (lower.includes('focus') || lower.includes('today') || lower.includes('priority')) return 'focus'
  if (lower.includes('summary') || lower.includes('week') || lower.includes('productivity')) return 'summary'
  if (lower.includes('block') || lower.includes('stuck')) return 'blocked'
  if (lower.includes('budget') || lower.includes('cost') || lower.includes('spend')) return 'budget'

  return 'focus'
}

export function useCopilot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isTyping, setIsTyping] = useState(false)

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    // fake delay to simulate AI thinking
    await new Promise(r => setTimeout(r, 1000 + Math.random() * 1000))

    const type = detectResponseType(content)
    const response = mockResponses[type] || mockResponses['focus']

    setMessages(prev => [...prev, {
      id: generateId(),
      role: 'assistant',
      content: response,
      timestamp: new Date()
    }])
    setIsTyping(false)
  }, [])

  const clearMessages = useCallback(() => {
    setMessages(initialMessages)
  }, [])

  return { messages, isTyping, sendMessage, clearMessages }
}
