'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Message } from '../types'
import { sendChatMessage, fetchConversations, fetchConversation, type ConversationDTO } from '@/lib/api/copilot/copilotApi'
import { useCopilotContext } from './useCopilotContext'

function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

const MAX_MESSAGES = 100

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content: `Hey! I'm AI Cortex, your project management assistant.

I can read your projects, tasks and team data, and I can also take action for you. Try things like:
- "Which projects are at risk of going over budget?"
- "Log 2 hours of design work this morning"
- "Create a task to review the Acme mockups"
- "Mark the onboarding task as done"

I'll always confirm before changing anything. What do you need?`,
  timestamp: new Date()
}

export function useCopilot() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [conversationId, setConversationId] = useState<number | null>(null)
  const [conversations, setConversations] = useState<ConversationDTO[]>([])

  const messagesRef = useRef<Message[]>(messages)
  messagesRef.current = messages

  const sendingRef = useRef(false)

  const { context, refresh: refreshContext } = useCopilotContext()

  // load the most recent conversation on mount so messages survive a refresh
  useEffect(() => {
    async function restoreLastConversation() {
      try {
        const convos = await fetchConversations()
        setConversations(convos)

        if (convos.length > 0) {
          const latest = await fetchConversation(convos[0].id)
          if (latest.messages && latest.messages.length > 0) {
            const restored: Message[] = [WELCOME_MESSAGE]
            for (const msg of latest.messages) {
              restored.push({
                id: generateId(),
                role: msg.role as 'user' | 'assistant',
                content: msg.content,
                timestamp: new Date(msg.createdAt)
              })
            }
            setMessages(restored)
            setConversationId(latest.id)
          }
        }
      } catch {
        // failed to load, just start fresh
      }
    }

    restoreLastConversation()
  }, [])

  const loadConversations = useCallback(async () => {
    try {
      const data = await fetchConversations()
      setConversations(data)
    } catch {
      // not critical, just skip
    }
  }, [])

  const loadConversation = useCallback((conv: ConversationDTO) => {
    const loaded: Message[] = [WELCOME_MESSAGE]
    for (const msg of conv.messages) {
      loaded.push({
        id: generateId(),
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
        timestamp: new Date(msg.createdAt)
      })
    }
    setMessages(loaded)
    setConversationId(conv.id)
    setError(null)
  }, [])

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
      if (next.length > MAX_MESSAGES) return next.slice(next.length - MAX_MESSAGES)
      return next
    })
    setIsTyping(true)

    try {
      const ctx = await refreshContext()

      const current = messagesRef.current
      const chatHistory = current
        .filter(m => m.id !== 'welcome')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      chatHistory.push({ role: 'user' as const, content })

      const response = await sendChatMessage(chatHistory, ctx, conversationId)

      // track the conversation id from the backend
      if (response.conversationId) {
        setConversationId(response.conversationId)
      }

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
        actions: response.actions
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
  }, [refreshContext, conversationId])

  const clearMessages = useCallback(() => {
    setMessages([WELCOME_MESSAGE])
    setConversationId(null)
    setError(null)
  }, [])

  return {
    messages,
    isTyping,
    error,
    sendMessage,
    clearMessages,
    context,
    conversationId,
    conversations,
    loadConversations,
    loadConversation
  }
}
