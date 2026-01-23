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

const mockResponses: Record<string, string> = {
  'risk': `**2 projects** need attention:\n\n**Mobile App Redesign** - HIGH RISK\n- 3 days until deadline, only 45% complete\n- 2 blocked tasks\n\n**API Migration** - MEDIUM RISK\n- John logged 0 hours this week`,
  'overloaded': `**Sarah Chen** is overloaded:\n- 45 hours this week (112% capacity)\n- 8 active tasks\n\nConsider reassigning tasks to Mike (45% utilized).`,
  'focus': `**Your priorities today:**\n\n1. Review Sarah's design mockups (blocking 2 tasks)\n2. API endpoint testing (due tomorrow)\n3. Update project docs (due in 3 days)`,
  'default': `I can help you with:\n- Project risks and deadlines\n- Team workload analysis\n- Daily priorities\n- Blocked tasks\n\nWhat would you like to know?`
}

function detectResponseType(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('risk') || lower.includes('deadline') || lower.includes('behind')) return 'risk'
  if (lower.includes('overload') || lower.includes('workload') || lower.includes('capacity')) return 'overloaded'
  if (lower.includes('focus') || lower.includes('today') || lower.includes('priority')) return 'focus'
  return 'default'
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
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // don't show on landing or on the full AI Copilot page
  const isLandingPage = pathname === '/'
  const isAICopilotPage = pathname === '/AICopilot'
  const shouldShow = !isLandingPage && !isAICopilotPage

  // keyboard shortcut: Cmd/Ctrl + J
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

  // auto-scroll when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  // focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    await new Promise(r => setTimeout(r, 800 + Math.random() * 700))

    const type = detectResponseType(content)
    const response = mockResponses[type] || mockResponses['default']

    setMessages(prev => [...prev, {
      id: generateId(),
      role: 'assistant',
      content: response,
      timestamp: new Date()
    }])
    setIsTyping(false)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return
    sendMessage(input.trim())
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
      {/* Floating button */}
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

      {/* Sheet panel */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md p-0 flex flex-col [&>button]:hidden"
          style={{ backgroundColor: themeColors.background, borderColor: themeColors.border }}
        >
          {/* Header */}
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

          {/* Messages */}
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

          {/* Input */}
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
