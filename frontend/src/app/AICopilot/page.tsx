'use client'

import React, { useState } from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTheme } from '@/contexts/ThemeContext'
import { ChatContainer, ProjectInsightsSidebar, ConversationArchive } from './components'
import { useCopilot } from './hooks/useCopilot'
import { useProjectInsights } from './hooks/useProjectInsights'
import { suggestedQuestions } from './suggestedQuestions'
import { PanelRightClose, PanelRight, Archive, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ConversationDTO } from '@/lib/api/copilot/copilotApi'

function CopilotContent() {
  const { themeColors } = useTheme()
  const { messages, isTyping, sendMessage, clearMessages, context, conversationId, loadConversation } = useCopilot()
  const { projectRisks, teamWorkload, quickInsights } = useProjectInsights(context)
  const [showSidebar, setShowSidebar] = useState(true)
  const [showArchive, setShowArchive] = useState(false)

  const handleSelectConversation = (conv: ConversationDTO) => {
    loadConversation(conv)
  }

  const handleNewConversation = () => {
    clearMessages()
  }

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden relative" style={{ backgroundColor: themeColors.background }}>
      {/* mobile overlay for archive */}
      {showArchive && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={() => setShowArchive(false)}
        />
      )}

      {/* archive panel - overlay on mobile, inline on desktop */}
      {showArchive && (
        <div
          className="fixed md:relative inset-y-0 left-0 z-30 md:z-auto w-72 border-r shrink-0 flex flex-col shadow-xl md:shadow-none"
          style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
        >
          <ConversationArchive
            activeConversationId={conversationId}
            onSelectConversation={(conv) => {
              handleSelectConversation(conv)
              if (window.innerWidth < 768) setShowArchive(false)
            }}
            onNewConversation={handleNewConversation}
            themeColors={themeColors}
          />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* toolbar */}
        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 border-b shrink-0" style={{ borderColor: themeColors.border, backgroundColor: themeColors.background }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowArchive(!showArchive)}
            className="gap-1.5 text-xs"
            style={{ color: themeColors.secondary }}
          >
            {showArchive ? <X className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
            <span className="hidden sm:inline">{showArchive ? 'Close Archive' : 'Archive'}</span>
          </Button>
        </div>

        <ChatContainer
          messages={messages}
          isTyping={isTyping}
          suggestedQuestions={suggestedQuestions}
          onSendMessage={sendMessage}
          onSelectQuestion={sendMessage}
          themeColors={themeColors}
        />
      </div>

      {/* mobile insights toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowSidebar(!showSidebar)}
        className="fixed bottom-24 right-4 z-10 h-10 w-10 rounded-full shadow-lg md:hidden"
        style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, color: themeColors.secondary }}
      >
        {showSidebar ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
      </Button>

      {/* desktop insights toggle */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowSidebar(!showSidebar)}
        className="hidden md:flex fixed top-20 right-4 z-10 gap-2 text-xs"
        style={{ color: themeColors.secondary }}
      >
        {showSidebar ? <PanelRightClose className="h-4 w-4" /> : <PanelRight className="h-4 w-4" />}
        {showSidebar ? 'Hide Insights' : 'Show Insights'}
      </Button>

      {/* mobile overlay for sidebar */}
      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* sidebar - overlay on mobile, inline on desktop */}
      {showSidebar && (
        <div className="fixed md:relative inset-y-0 right-0 z-30 md:z-auto shadow-xl md:shadow-none">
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
