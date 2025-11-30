import React from 'react'
import { MessageCircle } from 'lucide-react'
import { PLACEHOLDER_MESSAGES } from '../constants'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

/**
 * Shown when no conversation is selected
 */
const EmptyState: React.FC = () => {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <div
      className="flex-1 flex items-center justify-center"
      style={{ backgroundColor: getBorderColor(themeColors.secondary, '05') }}
    >
      <div className="text-center">
        <MessageCircle
          className="h-16 w-16 mx-auto mb-4"
          style={{ color: getBorderColor(themeColors.secondary, '40') }}
        />
        <h3
          className="text-lg font-medium mb-2"
          style={{ color: textColor }}
        >
          {PLACEHOLDER_MESSAGES.SELECT_CONVERSATION}
        </h3>
        <p style={{ color: subtextColor }}>
          Choose a conversation from the list to start messaging
        </p>
      </div>
    </div>
  )
}

export default EmptyState
