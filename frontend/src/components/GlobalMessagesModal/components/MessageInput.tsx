import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send } from 'lucide-react'
import { PLACEHOLDER_MESSAGES } from '../constants'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
}

/**
 * Input field for typing and sending messages
 */
const MessageInput: React.FC<MessageInputProps> = ({
  value,
  onChange,
  onSend,
  disabled = false
}) => {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)

  // Send message on Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div
      className="px-3 sm:px-4 py-2.5 sm:py-3"
      style={{
        borderTop: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
        backgroundColor: themeColors.background
      }}
    >
      <div className="flex gap-2">
        <Input
          placeholder={PLACEHOLDER_MESSAGES.TYPE_MESSAGE}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1"
          disabled={disabled}
          style={{
            backgroundColor: themeColors.background,
            borderColor: getBorderColor(themeColors.accent, '30'),
            color: textColor
          }}
        />
        <Button
          onClick={onSend}
          disabled={!value.trim() || disabled}
          style={{
            backgroundColor: themeColors.primary,
            color: getTextColor(themeColors.primary)
          }}
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export default MessageInput
