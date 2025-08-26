'use client'

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MessageCircle, Send, Search, Plus, ArrowLeft, MoreVertical } from 'lucide-react'

// Import types from local types file
import {
  Message,
  Conversation,
  AvailableUser
} from './GlobalMessagesModal/types'

// Import custom hooks
import { useTeamMembers } from './GlobalMessagesModal/useTeamMembers'

// Import the Messages context
import { useMessages } from '@/contexts/MessagesContext'

const GlobalMessagesModal: React.FC = () => {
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

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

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

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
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
        <DialogContent className="max-w-4xl h-[600px] p-0">
          <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r bg-gray-50 flex flex-col">
            <DialogHeader className="p-4 border-b bg-white">
              <DialogTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Messages
              </DialogTitle>
            </DialogHeader>
            
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Button
                className="w-full gap-2 mb-4"
                onClick={() => setShowNewConversationModal(true)}
                disabled={teamLoading}
              >
                <Plus className="h-4 w-4" />
                {teamLoading ? 'Loading...' : 'New Conversation'}
              </Button>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-1 p-2">
                {filteredConversations.length > 0 ? (
                  filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedConversation?.id === conversation.id
                        ? 'bg-blue-100 border border-blue-200'
                        : 'hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conversation.avatar} />
                          <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {conversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm truncate">{conversation.name}</h4>
                          <span className="text-xs text-gray-500">{conversation.lastMessageTime}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate mt-1">
                          {conversation.lastMessage}
                        </p>
                        {conversation.unreadCount > 0 && (
                          <Badge variant="default" className="mt-2 h-5 text-xs">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))
                ) : searchTerm ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No conversations found matching "{searchTerm}"</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No conversations yet</p>
                    <p className="text-sm text-gray-400">Start a new conversation to get started</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b bg-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedConversation(null)}
                      className="md:hidden"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={selectedConversation.avatar} />
                      <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{selectedConversation.name}</h3>
                      <p className="text-sm text-gray-500">
                        {selectedConversation.isOnline ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>

                {/* Messages */}
                <div className="flex-1 flex flex-col min-h-0">
                  <ScrollArea className="flex-1">
                    <div className="px-4 pt-4 pb-4 min-h-[400px] flex flex-col justify-end">
                      <div className="space-y-4 flex-1">
                        {selectedConversation.messages.length > 0 ? (
                          selectedConversation.messages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${
                                message.senderId === 'me' ? 'justify-end' : 'justify-start'
                              }`}
                            >
                              <div
                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                  message.senderId === 'me'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-900'
                                }`}
                              >
                                <p className="text-sm">{message.content}</p>
                                <p
                                  className={`text-xs mt-1 ${
                                    message.senderId === 'me' ? 'text-blue-100' : 'text-gray-500'
                                  }`}
                                >
                                  {message.timestamp}
                                </p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="flex items-center justify-center h-full text-gray-500">
                            <p>No messages yet. Start the conversation!</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </ScrollArea>

                  {/* Message Input */}
                  <div className="px-4 py-3 border-t bg-white mb-7">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* No conversation selected */
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium mb-2 text-gray-900">Select a conversation</h3>
                  <p className="text-gray-600">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        </DialogContent>
      </Dialog>

      {/* New Conversation Modal */}
      <Dialog open={showNewConversationModal} onOpenChange={() => setShowNewConversationModal(false)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Start New Conversation
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search users..."
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <ScrollArea className="h-80">
              <div className="space-y-2">
                {teamLoading ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Loading team members...</p>
                  </div>
                ) : teamError ? (
                  <div className="text-center py-8">
                    <p className="text-red-500">{teamError}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => window.location.reload()}
                    >
                      Retry
                    </Button>
                  </div>
                ) : filteredAvailableUsers.length > 0 ? (
                  filteredAvailableUsers.map((user) => (
                    <div
                      key={user.id}
                      onClick={() => handleStartNewConversation(user)}
                      className="p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          {user.isOnline && (
                            <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm truncate">{user.name}</h4>
                            <span className="text-xs text-gray-500">
                              {user.isOnline ? 'Online' : 'Offline'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{user.role}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                          {user.department && (
                            <Badge variant="secondary" className="mt-1 text-xs">
                              {user.department}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : userSearchTerm ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No users found matching "{userSearchTerm}"</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No team members available</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default GlobalMessagesModal
