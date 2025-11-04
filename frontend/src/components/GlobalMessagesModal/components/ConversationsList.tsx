import React from 'react'
import { DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MessageCircle, Search, Plus } from 'lucide-react'
import { Conversation } from '../types'
import ConversationItem from './ConversationItem'
import { PLACEHOLDER_MESSAGES, UI_TEXT } from '../constants'

interface ConversationsListProps {
  conversations: Conversation[]
  selectedConversation: Conversation | null
  searchTerm: string
  onSearchChange: (value: string) => void
  onConversationSelect: (conversation: Conversation) => void
  onNewConversation: () => void
  teamLoading: boolean
}

/**
 * Displays list of conversations with search
 */
const ConversationsList: React.FC<ConversationsListProps> = ({
  conversations,
  selectedConversation,
  searchTerm,
  onSearchChange,
  onConversationSelect,
  onNewConversation,
  teamLoading
}) => {
  // Filter conversations by search term
  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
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
            placeholder={PLACEHOLDER_MESSAGES.SEARCH_CONVERSATIONS}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button
          className="w-full gap-2 mb-4"
          onClick={onNewConversation}
          disabled={teamLoading}
        >
          <Plus className="h-4 w-4" />
          {teamLoading ? 'Loading...' : UI_TEXT.NEW_MESSAGE}
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isSelected={selectedConversation?.id === conversation.id}
                onClick={() => onConversationSelect(conversation)}
              />
            ))
          ) : searchTerm ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No conversations found matching "{searchTerm}"</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">{PLACEHOLDER_MESSAGES.NO_CONVERSATIONS}</p>
              <p className="text-sm text-gray-400">Start a new conversation to get started</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

export default ConversationsList
