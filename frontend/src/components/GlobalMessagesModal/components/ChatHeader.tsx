import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ArrowLeft, MoreVertical } from 'lucide-react'
import { Conversation } from '../types'
import { getInitials } from '../utils'
import { UI_TEXT, AVATAR_SIZES } from '../constants'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface ChatHeaderProps {
  conversation: Conversation
  onBack?: () => void
}

/**
 * Header for active chat showing user info
 */
const ChatHeader: React.FC<ChatHeaderProps> = ({ conversation, onBack }) => {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <div
      className="p-4 flex items-center justify-between"
      style={{
        borderBottom: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
        backgroundColor: themeColors.background
      }}
    >
      <div className="flex items-center gap-3">
        {/* Back button for mobile view */}
        {onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="md:hidden"
            style={{ color: themeColors.primary }}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <Avatar
          className={AVATAR_SIZES.SMALL}
          style={{
            border: `2px solid ${themeColors.primary}`
          }}
        >
          <AvatarImage src={conversation.avatar} />
          <AvatarFallback
            style={{
              backgroundColor: getBorderColor(themeColors.primary, '20'),
              color: themeColors.primary
            }}
          >
            {getInitials(conversation.name)}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-medium" style={{ color: textColor }}>
            {conversation.name}
          </h3>
          <p className="text-sm" style={{ color: subtextColor }}>
            {conversation.isOnline ? UI_TEXT.ONLINE : UI_TEXT.OFFLINE}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        style={{ color: themeColors.primary }}
      >
        <MoreVertical className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default ChatHeader
