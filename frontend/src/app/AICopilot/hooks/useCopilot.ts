'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Message } from '../types'
import { fetchCopilotContext, sendChatMessage, CopilotContext } from '@/lib/api/copilot/copilotApi'

function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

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

  // cache context to avoid refetching on every message
  const contextRef = useRef<CopilotContext | null>(null)
  const contextLoadedRef = useRef(false)

  // load context on mount
  useEffect(() => {
    if (contextLoadedRef.current) return
    contextLoadedRef.current = true

    fetchCopilotContext()
      .then(ctx => {
        contextRef.current = ctx
      })
      .catch(err => {
        console.error('Failed to load context:', err)
      })
  }, [])

  const sendMessage = useCallback(async (content: string) => {
    setError(null)

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    try {
      // refresh context if not loaded or stale (refresh every call for now)
      const context = await fetchCopilotContext()
      contextRef.current = context

      // build chat history (skip welcome message, only last 10 messages for context window)
      const chatHistory = messages
        .filter(m => m.id !== 'welcome')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      // add current user message
      chatHistory.push({ role: 'user' as const, content })

      const response = await sendChatMessage(chatHistory, context)

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])

    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong'
      setError(errorMsg)

      // show error as assistant message
      const errorMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: `Sorry, I ran into an issue: ${errorMsg}\n\nPlease make sure your OpenAI API key is configured in the .env file.`,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }, [messages])

  const clearMessages = useCallback(() => {
    setMessages([WELCOME_MESSAGE])
    setError(null)
  }, [])

  return {
    messages,
    isTyping,
    error,
    sendMessage,
    clearMessages,
    context: contextRef.current
  }
}
