'use client'

import React from 'react'
import { SuggestedQuestion } from '../types'

interface SuggestedQuestionsProps {
  questions: SuggestedQuestion[]
  onSelect: (question: string) => void
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

export function SuggestedQuestions({ questions, onSelect, themeColors }: SuggestedQuestionsProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-medium" style={{ color: themeColors.secondary, opacity: 0.6 }}>
        <span>Suggested questions</span>
        <div className="flex-1 h-px" style={{ backgroundColor: themeColors.border }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => onSelect(q.text)}
            className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 group hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, color: themeColors.secondary }}
          >
            <span className="text-lg group-hover:scale-110 transition-transform">{q.icon}</span>
            <span className="line-clamp-2">{q.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
