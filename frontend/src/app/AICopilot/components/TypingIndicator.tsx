'use client'

import React from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bot } from 'lucide-react'

interface TypingIndicatorProps {
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

export function TypingIndicator({ themeColors }: TypingIndicatorProps) {
  return (
    <div className="flex gap-3 py-4">
      <Avatar className="h-8 w-8 shrink-0 bg-gradient-to-br from-violet-500 to-purple-600">
        <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>

      <div
        className="rounded-2xl rounded-tl-sm px-4 py-3 border"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border }}
      >
        <div className="flex items-center gap-1.5">
          {[0, 150, 300].map((delay) => (
            <div
              key={delay}
              className="w-2 h-2 rounded-full animate-bounce"
              style={{ backgroundColor: themeColors.primary, animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
