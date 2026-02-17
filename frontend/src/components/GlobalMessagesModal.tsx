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
import type { Conversation, AvailableUser } from '@/types'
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
    addMessageToConversation,
    markConversationAsRead,
    deleteConversation
  } = useMessages()
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewConversationModal, setShowNewConversationModal] = useState(false)
  const [userSearchTerm, setUserSearchTerm] = useState('')

  // Use the custom hooks
  const { teamMembers, loading: teamLoading, error: teamError } = useTeamMembers()

  // Derive selected conversation from conversations array so it updates when messages change
  const selectedConversation = selectedConversationId
    ? conversations.find(c => c.id === selectedConversationId) || null
    : null

  const filteredAvailableUsers = teamMembers.filter(user =>
    user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(userSearchTerm.toLowerCase())
  )

  const handleSelectConversation = (conv: Conversation | null) => {
    setSelectedConversationId(conv?.id || null)
    if (conv) {
      markConversationAsRead(conv.id)
    }
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const messageData = {
      senderId: 'me',
      senderName: 'You',
      content: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true
    }

    addMessageToConversation(selectedConversation.id, messageData)
    setNewMessage('')
  }

  const handleStartNewConversation = async (user: AvailableUser) => {
    const existingConversation = conversations.find(conv => conv.participantId === user.id)
    if (existingConversation) {
      handleSelectConversation(existingConversation)
    } else {
      const newConversation = await createNewConversation(user)
      if (newConversation) {
        handleSelectConversation(newConversation)
      }
    }
    setShowNewConversationModal(false)
    setUserSearchTerm('')
  }

  const handleDeleteConversation = async () => {
    if (!selectedConversation) return
    await deleteConversation(selectedConversation.id)
    setSelectedConversationId(null)
  }

  const handleClose = () => {
    setSelectedConversationId(null)
    setSearchTerm('')
    setNewMessage('')
    setShowNewConversationModal(false)
    setUserSearchTerm('')
    closeMessages()
  }

  return (
    <>
      {/* Main Messages Modal */}
      <Dialog open={showMessagesModal && !showNewConversationModal} onOpenChange={handleClose}>
        <DialogContent
          className="max-w-4xl h-[85vh] sm:h-[600px] p-0"
          style={{
            backgroundColor: themeColors.background,
            borderColor: getBorderColor(themeColors.accent, '30')
          }}
        >
          <div className="flex h-full">
            {/* mobile: show list when nothing selected, hide when chatting */}
            <div className={`${selectedConversationId ? 'hidden' : 'flex'} sm:flex sm:w-1/3 flex-col`}
              style={{
                borderRight: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
              }}
            >
              <ConversationsList
                conversations={conversations}
                selectedConversation={selectedConversation}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onConversationSelect={handleSelectConversation}
                onNewConversation={() => setShowNewConversationModal(true)}
                teamLoading={teamLoading}
              />
            </div>

            {/* mobile: show chat when conversation selected */}
            <div className={`${selectedConversationId ? 'flex' : 'hidden'} sm:flex flex-1 flex-col`}>
              <ChatArea
                selectedConversation={selectedConversation}
                newMessage={newMessage}
                onNewMessageChange={setNewMessage}
                onSendMessage={handleSendMessage}
                onBack={() => setSelectedConversationId(null)}
                onDelete={handleDeleteConversation}
              />
            </div>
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
