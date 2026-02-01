'use client'

import { useState, useCallback, useRef } from 'react'
import { Message } from '../types'
import { sendChatMessage } from '@/lib/api/copilot/copilotApi'
import { useCopilotContext } from './useCopilotContext'

function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

const MAX_MESSAGES = 100

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content: `Hey! I'm AI Cortex, your project management assistant.

I have access to your real project data, tasks, and team information. Ask me anything like:
- "Which projects are at risk of going over budget?"
- "Who on the team is overloaded?"
- "What should I focus on today?"
- "Give me a summary of our current projects"

What would you like to know?`,
  timestamp: new Date()
}

export function useCopilot() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // keep a ref so sendMessage always sees the latest messages
  // without needing messages in the dependency array (avoids stale closure)
  const messagesRef = useRef<Message[]>(messages)
  messagesRef.current = messages

  // guards against double-sends while a request is in flight
  const sendingRef = useRef(false)

  const { context, refresh: refreshContext } = useCopilotContext()

  const sendMessage = useCallback(async (content: string) => {
    if (sendingRef.current) return
    sendingRef.current = true
    setError(null)

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => {
      const next = [...prev, userMessage]
      // cap to prevent unbounded growth in long sessions
      if (next.length > MAX_MESSAGES) return next.slice(next.length - MAX_MESSAGES)
      return next
    })
    setIsTyping(true)

    try {
      const ctx = await refreshContext()

      // read from ref so we always get the latest, not a stale closure snapshot
      const current = messagesRef.current
      const chatHistory = current
        .filter(m => m.id !== 'welcome')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      chatHistory.push({ role: 'user' as const, content })

      const response = await sendChatMessage(chatHistory, ctx)

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      }

      setMessages(prev => {
        const next = [...prev, assistantMessage]
        if (next.length > MAX_MESSAGES) return next.slice(next.length - MAX_MESSAGES)
        return next
      })
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong'
      setError(errorMsg)

      const errorMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: `Sorry, I ran into an issue: ${errorMsg}\n\nPlease make sure your OpenAI API key is configured in the .env file.`,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
      sendingRef.current = false
    }
  }, [refreshContext])

  const clearMessages = useCallback(() => {
    setMessages([WELCOME_MESSAGE])
    setError(null)
  }, [])

  return { messages, isTyping, error, sendMessage, clearMessages, context }
}
