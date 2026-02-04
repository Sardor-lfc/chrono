'use client'

import React, { useEffect, useState } from 'react'
import { MessageSquare, Trash2, Plus, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { fetchConversations, fetchConversation, deleteConversation } from '@/lib/api/copilot/copilotApi'
import type { ConversationDTO } from '@/lib/api/copilot/copilotApi'

interface ConversationArchiveProps {
  activeConversationId: number | null
  onSelectConversation: (conv: ConversationDTO) => void
  onNewConversation: () => void
  themeColors: {
    primary: string
    secondary: string
    background: string
    cardBg: string
    border: string
    [key: string]: string
  }
}

function timeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diff = now.getTime() - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString()
}

export function ConversationArchive({
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  themeColors
}: ConversationArchiveProps) {
  const [conversations, setConversations] = useState<ConversationDTO[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadConversations()
  }, [activeConversationId])

  async function loadConversations() {
    try {
      const data = await fetchConversations()
      setConversations(data)
    } catch {
      // couldn't load, just show empty
    } finally {
      setLoading(false)
    }
  }

  async function handleSelect(conv: ConversationDTO) {
    try {
      const full = await fetchConversation(conv.id)
      onSelectConversation(full)
    } catch {
      // failed to load
    }
  }

  async function handleDelete(e: React.MouseEvent, id: number) {
    e.stopPropagation()
    try {
      await deleteConversation(id)
      setConversations(prev => prev.filter(c => c.id !== id))
      if (activeConversationId === id) {
        onNewConversation()
      }
    } catch {
      // failed to delete
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: themeColors.border }}>
        <h3 className="text-sm font-medium" style={{ color: themeColors.secondary }}>
          Archive
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onNewConversation}
          className="h-7 gap-1 text-xs"
          style={{ color: themeColors.primary }}
        >
          <Plus className="w-3.5 h-3.5" />
          New Chat
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {loading && (
            <p className="text-xs text-center py-4 opacity-50" style={{ color: themeColors.secondary }}>
              Loading...
            </p>
          )}

          {!loading && conversations.length === 0 && (
            <p className="text-xs text-center py-4 opacity-50" style={{ color: themeColors.secondary }}>
              No conversations yet
            </p>
          )}

          {conversations.map(conv => {
            const isActive = conv.id === activeConversationId
            return (
              <button
                key={conv.id}
                onClick={() => handleSelect(conv)}
                className="w-full text-left px-3 py-2.5 rounded-lg transition-colors group flex items-start gap-2"
                style={{
                  backgroundColor: isActive ? `${themeColors.primary}15` : 'transparent',
                  border: isActive ? `1px solid ${themeColors.primary}30` : '1px solid transparent'
                }}
              >
                <MessageSquare
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: isActive ? themeColors.primary : themeColors.secondary }}
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm truncate"
                    style={{ color: isActive ? themeColors.primary : themeColors.secondary }}
                  >
                    {conv.title || 'Untitled'}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 opacity-40" style={{ color: themeColors.secondary }} />
                    <span className="text-xs opacity-40" style={{ color: themeColors.secondary }}>
                      {timeAgo(conv.updatedAt)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={(e) => handleDelete(e, conv.id)}
                  className="opacity-0 group-hover:opacity-60 hover:!opacity-100 p-1 rounded transition-opacity"
                  style={{ color: themeColors.secondary }}
                  title="Delete conversation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </button>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
