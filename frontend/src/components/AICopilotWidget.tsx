'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Bot, X, Send, Sparkles, Maximize2 } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { sendChatMessage, fetchCopilotContext, fetchConversations, fetchConversation } from '@/lib/api/copilot/copilotApi'
import type { CopilotContext } from '@/lib/api/copilot/copilotApi'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const initialMessage: Message = {
  id: '1',
  role: 'assistant',
  content: `Hey! I'm AI Cortex. Ask me about your projects, team workload, or what to focus on today.`,
  timestamp: new Date()
}

function generateId() {
  return Math.random().toString(36).slice(2, 11)
}

export function AICopilotWidget() {
  const { themeColors } = useTheme()
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([initialMessage])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [conversationId, setConversationId] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const sendingRef = useRef(false)
  const contextRef = useRef<CopilotContext | null>(null)
  const loadedRef = useRef(false)

  const isLandingPage = pathname === '/'
  const isAICopilotPage = pathname === '/AICopilot'
  const shouldShow = !isLandingPage && !isAICopilotPage

  // load last conversation when widget opens for the first time
  useEffect(() => {
    if (!isOpen || loadedRef.current) return
    loadedRef.current = true

    async function restore() {
      try {
        const convos = await fetchConversations()
        if (convos.length > 0) {
          const latest = await fetchConversation(convos[0].id)
          if (latest.messages && latest.messages.length > 0) {
            const restored: Message[] = [initialMessage]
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
        // no saved conversations, just use the welcome message
      }
    }

    restore()
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
        e.preventDefault()
        if (!isAICopilotPage) {
          setIsOpen(prev => !prev)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAICopilotPage])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  const handleSend = useCallback(async (content: string) => {
    if (sendingRef.current) return
    sendingRef.current = true

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    try {
      // fetch context if we don't have it yet
      if (!contextRef.current) {
        contextRef.current = await fetchCopilotContext()
      }

      const chatHistory = messages
        .filter(m => m.id !== '1')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))
      chatHistory.push({ role: 'user' as const, content })

      const response = await sendChatMessage(chatHistory, contextRef.current, conversationId)

      if (response.conversationId) {
        setConversationId(response.conversationId)
      }

      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      }])
    } catch {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: 'Sorry, something went wrong. Try again.',
        timestamp: new Date()
      }])
    } finally {
      setIsTyping(false)
      sendingRef.current = false
    }
  }, [messages, conversationId])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return
    handleSend(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const openFullPage = () => {
    setIsOpen(false)
    router.push('/AICopilot')
  }

  if (!shouldShow) return null

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-2xl shadow-xl transition-all duration-200 hover:scale-110 hover:shadow-2xl active:scale-95 group"
        style={{
          background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.accent || themeColors.primary} 100%)`
        }}
        title="Open AI Cortex (Ctrl+J)"
      >
        <div className="relative">
          <Sparkles className="w-6 h-6 text-white transition-transform group-hover:rotate-12" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        </div>
      </button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md p-0 flex flex-col [&>button]:hidden"
          style={{ backgroundColor: themeColors.background, borderColor: themeColors.border }}
        >
          <div
            className="flex items-center justify-between px-4 py-3 border-b shrink-0"
            style={{ borderColor: themeColors.border }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: themeColors.primary }}
              >
                <Bot className="w-4 h-4 text-white" />
              </div>
              <SheetTitle style={{ color: themeColors.secondary }}>AI Cortex</SheetTitle>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={openFullPage}
                className="h-8 w-8"
                style={{ color: themeColors.secondary }}
                title="Open full page"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8"
                style={{ color: themeColors.secondary }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <ScrollArea ref={scrollRef} className="flex-1 px-4 py-3">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap',
                      msg.role === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm'
                    )}
                    style={{
                      backgroundColor: msg.role === 'user' ? themeColors.primary : themeColors.cardBg,
                      color: msg.role === 'user' ? '#fff' : themeColors.secondary,
                      border: msg.role === 'assistant' ? `1px solid ${themeColors.border}` : 'none'
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div
                    className="rounded-lg rounded-bl-sm px-3 py-2 text-sm"
                    style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                  >
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: themeColors.secondary, animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: themeColors.secondary, animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: themeColors.secondary, animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <form onSubmit={handleSubmit} className="px-4 py-3 border-t shrink-0" style={{ borderColor: themeColors.border }}>
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg border"
              style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask something..."
                disabled={isTyping}
                rows={1}
                className="flex-1 resize-none bg-transparent border-0 focus:outline-none text-sm disabled:opacity-50"
                style={{ minHeight: '20px', maxHeight: '80px', color: themeColors.secondary }}
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || isTyping}
                className="h-7 w-7 rounded-full shrink-0 disabled:opacity-30"
                style={{
                  backgroundColor: input.trim() ? themeColors.primary : 'transparent',
                  color: input.trim() ? '#fff' : themeColors.secondary,
                  border: input.trim() ? 'none' : `1px solid ${themeColors.border}`
                }}
              >
                {isTyping ? <Sparkles className="h-3.5 w-3.5 animate-pulse" /> : <Send className="h-3.5 w-3.5" />}
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  )
}
