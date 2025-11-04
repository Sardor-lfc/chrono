import React from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Conversation } from '../types'
import ChatHeader from './ChatHeader'
import MessageItem from './MessageItem'
import MessageInput from './MessageInput'
import EmptyState from './EmptyState'

interface ChatAreaProps {
  selectedConversation: Conversation | null
  newMessage: string
  onNewMessageChange: (value: string) => void
  onSendMessage: () => void
  onBack?: () => void
}

/**
 * Main chat area showing messages and input
 */
const ChatArea: React.FC<ChatAreaProps> = ({
  selectedConversation,
  newMessage,
  onNewMessageChange,
  onSendMessage,
  onBack
}) => {
  // Show empty state if no conversation selected
  if (!selectedConversation) {
    return <EmptyState />
  }

  return (
    <div className="flex-1 flex flex-col">
      <ChatHeader
        conversation={selectedConversation}
        onBack={onBack}
      />

      {/* Messages area */}
      <div className="flex-1 flex flex-col min-h-0">
        <ScrollArea className="flex-1">
          <div className="px-4 pt-4 pb-4 min-h-[400px] flex flex-col justify-end">
            <div className="space-y-4 flex-1">
              {selectedConversation.messages.length > 0 ? (
                selectedConversation.messages.map((message) => (
                  <MessageItem
                    key={message.id}
                    message={message}
                  />
                ))
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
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
