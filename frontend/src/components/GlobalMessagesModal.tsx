'use client'

import React, { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'

// Import custom hooks
import { useTeamMembers } from './GlobalMessagesModal/useTeamMembers'

// Import the Messages context
import { useMessages } from '@/contexts/MessagesContext'

// Import components
import ConversationsList from './GlobalMessagesModal/components/ConversationsList'
import ChatArea from './GlobalMessagesModal/components/ChatArea'
import NewConversationModal from './GlobalMessagesModal/components/NewConversationModal'
import { Conversation, AvailableUser } from './GlobalMessagesModal/types'
import { useTheme } from '@/contexts/ThemeContext'
import { getBorderColor } from '@/app/Settings/utils/themeUtils'

const GlobalMessagesModal: React.FC = () => {
  // get theme colors from context
  const { themeColors } = useTheme()

  const {
    showMessagesModal,
    closeMessages,
    conversations,
    createNewConversation,
    addMessageToConversation
  } = useMessages()
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewConversationModal, setShowNewConversationModal] = useState(false)
  const [userSearchTerm, setUserSearchTerm] = useState('')

  // Use the custom hooks
  const { teamMembers, loading: teamLoading, error: teamError } = useTeamMembers()

  const filteredAvailableUsers = teamMembers.filter(user =>
    user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(userSearchTerm.toLowerCase())
  )

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const messageData = {
      senderId: 'me',
      senderName: 'You',
      content: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true
    }

    // Add message to conversation using helper function
    addMessageToConversation(selectedConversation.id, messageData)
    setNewMessage('')
  }

  const handleStartNewConversation = (user: AvailableUser) => {
    // Check if conversation already exists
    const existingConversation = conversations.find(conv => conv.id === user.id)
    if (existingConversation) {
      setSelectedConversation(existingConversation)
    } else {
      const newConversation = createNewConversation(user)
      setSelectedConversation(newConversation)
    }
    setShowNewConversationModal(false)
    setUserSearchTerm('')
  }

  const handleClose = () => {
    setSelectedConversation(null) // Reset selected conversation
    setSearchTerm('') // Reset search
    setNewMessage('') // Reset message input
    setShowNewConversationModal(false) // Close new conversation modal
    setUserSearchTerm('') // Reset user search
    closeMessages()
  }

  return (
    <>
      {/* Main Messages Modal */}
      <Dialog open={showMessagesModal && !showNewConversationModal} onOpenChange={handleClose}>
        <DialogContent
          className="max-w-4xl h-[600px] p-0"
          style={{
            backgroundColor: themeColors.background,
            borderColor: getBorderColor(themeColors.accent, '30')
          }}
        >
          <div className="flex h-full">
            <ConversationsList
              conversations={conversations}
              selectedConversation={selectedConversation}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onConversationSelect={setSelectedConversation}
              onNewConversation={() => setShowNewConversationModal(true)}
              teamLoading={teamLoading}
            />

            <ChatArea
              selectedConversation={selectedConversation}
              newMessage={newMessage}
              onNewMessageChange={setNewMessage}
              onSendMessage={handleSendMessage}
              onBack={() => setSelectedConversation(null)}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* New Conversation Modal */}
      <NewConversationModal
        isOpen={showNewConversationModal}
        onClose={() => setShowNewConversationModal(false)}
        availableUsers={filteredAvailableUsers}
        searchTerm={userSearchTerm}
        onSearchChange={setUserSearchTerm}
        onUserSelect={handleStartNewConversation}
        teamLoading={teamLoading}
        teamError={teamError}
      />
    </>
  )
}

export default GlobalMessagesModal
