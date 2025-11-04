import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ArrowLeft, MoreVertical } from 'lucide-react'
import { Conversation } from '../types'
import { getInitials } from '../utils'
import { UI_TEXT, AVATAR_SIZES } from '../constants'

interface ChatHeaderProps {
  conversation: Conversation
  onBack?: () => void
}

/**
 * Header for active chat showing user info
 */
const ChatHeader: React.FC<ChatHeaderProps> = ({ conversation, onBack }) => {
  return (
    <div className="p-4 border-b bg-white flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Back button for mobile view */}
        {onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="md:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <Avatar className={AVATAR_SIZES.SMALL}>
          <AvatarImage src={conversation.avatar} />
          <AvatarFallback>{getInitials(conversation.name)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-medium">{conversation.name}</h3>
          <p className="text-sm text-gray-500">
            {conversation.isOnline ? UI_TEXT.ONLINE : UI_TEXT.OFFLINE}
          </p>
        </div>
      </div>
      <Button variant="ghost" size="sm">
        <MoreVertical className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default ChatHeader
