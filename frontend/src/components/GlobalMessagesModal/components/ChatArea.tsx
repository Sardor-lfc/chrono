import React from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Conversation } from '../types'
import ChatHeader from './ChatHeader'
import MessageItem from './MessageItem'
import MessageInput from './MessageInput'
import EmptyState from './EmptyState'
import { useTheme } from '@/contexts/ThemeContext'
import { getSubtextColor } from '@/app/Settings/utils/themeUtils'

interface ChatAreaProps {
  selectedConversation: Conversation | null
  newMessage: string
  onNewMessageChange: (value: string) => void
  onSendMessage: () => void
  onBack?: () => void
  onDelete?: () => void
}

const ChatArea: React.FC<ChatAreaProps> = ({
  selectedConversation,
  newMessage,
  onNewMessageChange,
  onSendMessage,
  onBack,
  onDelete
}) => {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const subtextColor = getSubtextColor(themeColors.background)

  // Show empty state if no conversation selected
  if (!selectedConversation) {
    return <EmptyState />
  }

  return (
    <div className="flex-1 flex flex-col">
      <ChatHeader
        conversation={selectedConversation}
        onBack={onBack}
        onDelete={onDelete}
      />

      {/* Messages area */}
      <div className="flex-1 flex flex-col min-h-0">
        <ScrollArea className="flex-1">
          <div className="px-3 sm:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4 min-h-[250px] sm:min-h-[400px] flex flex-col justify-end">
            <div className="space-y-4 flex-1">
              {selectedConversation.messages.length > 0 ? (
                selectedConversation.messages.map((message) => (
                  <MessageItem
                    key={message.id}
                    message={message}
                  />
                ))
              ) : (
                <div
                  className="flex items-center justify-center h-full"
                  style={{ color: subtextColor }}
                >
                  <p>No messages yet. Start the conversation!</p>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>

        <MessageInput
          value={newMessage}
          onChange={onNewMessageChange}
          onSend={onSendMessage}
        />
      </div>
    </div>
  )
}

export default ChatArea
