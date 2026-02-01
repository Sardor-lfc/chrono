'use client'

import React, { useState } from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTheme } from '@/contexts/ThemeContext'
import { ChatContainer, ProjectInsightsSidebar } from './components'
import { useCopilot } from './hooks/useCopilot'
import { useProjectInsights } from './hooks/useProjectInsights'
import { suggestedQuestions } from './mockData'
import { PanelRightClose, PanelRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

function CopilotContent() {
  const { themeColors } = useTheme()
  const { messages, isTyping, sendMessage, context } = useCopilot()
  const { projectRisks, teamWorkload, quickInsights } = useProjectInsights(context)
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className="h-[calc(100vh-64px)] flex" style={{ backgroundColor: themeColors.background }}>
      <div className="flex-1 flex flex-col min-w-0">
        <ChatContainer
          messages={messages}
          isTyping={isTyping}
          suggestedQuestions={suggestedQuestions}
          onSendMessage={sendMessage}
          onSelectQuestion={sendMessage}
          themeColors={themeColors}
        />
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowSidebar(!showSidebar)}
        className="fixed bottom-24 right-4 z-10 h-10 w-10 rounded-full shadow-lg lg:hidden"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, color: themeColors.secondary }}
      >
        {showSidebar ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowSidebar(!showSidebar)}
        className="hidden lg:flex fixed top-20 right-4 z-10 gap-2 text-xs"
        style={{ color: themeColors.secondary }}
      >
        {showSidebar ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
        {showSidebar ? 'Hide Insights' : 'Show Insights'}
      </Button>

      {showSidebar && (
        <div className="hidden md:block">
          <ProjectInsightsSidebar
            projectRisks={projectRisks}
            teamWorkload={teamWorkload}
            quickInsights={quickInsights}
            themeColors={themeColors}
          />
        </div>
      )}
    </div>
  )
}

export default function AICopilotPage() {
  return (
    <ProtectedRoute>
      <CopilotContent />
    </ProtectedRoute>
  )
}
