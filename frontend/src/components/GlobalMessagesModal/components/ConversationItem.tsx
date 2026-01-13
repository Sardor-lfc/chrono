import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Conversation } from '../types'
import { getInitials, getLastMessagePreview } from '../utils'
import { AVATAR_SIZES, ONLINE_INDICATOR_SIZE } from '../constants'

interface ConversationItemProps {
  conversation: Conversation
  isSelected: boolean
  onClick: () => void
}

const ConversationItem: React.FC<ConversationItemProps> = ({
  conversation,
  isSelected,
  onClick
}) => {
  const avatarSrc = conversation.avatar && !conversation.avatar.includes('/api/placeholder')
    ? conversation.avatar
    : undefined

  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-colors ${
        isSelected
          ? 'bg-blue-100 border border-blue-200'
          : 'hover:bg-white'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar className={AVATAR_SIZES.MEDIUM}>
            {avatarSrc && <AvatarImage src={avatarSrc} />}
            <AvatarFallback>{getInitials(conversation.name)}</AvatarFallback>
          </Avatar>
          {conversation.isOnline && (
            <div className={`absolute -bottom-1 -right-1 ${ONLINE_INDICATOR_SIZE} bg-green-500 border-2 border-white rounded-full`} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-sm truncate">{conversation.name}</h4>
            <span className="text-xs text-gray-500">{conversation.lastMessageTime}</span>
          </div>
          <p className="text-sm text-gray-600 truncate mt-1">
            {getLastMessagePreview(conversation)}
          </p>
          {conversation.unreadCount > 0 && (
            <Badge variant="default" className="mt-2 h-5 text-xs">
              {conversation.unreadCount}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

export default ConversationItem
