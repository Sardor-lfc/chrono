import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageCircle } from 'lucide-react'
import { useMessages } from '@/contexts/MessagesContext'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface PortalHeaderProps {}

const PortalHeader: React.FC<PortalHeaderProps> = () => {
  const { openMessages } = useMessages()
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <div
      className="border-b shadow-sm"
      style={{
        backgroundColor: themeColors.background,
        borderColor: getBorderColor(themeColors.accent, '30')
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center"
              style={{
                background: `linear-gradient(to right, ${themeColors.primary}, ${themeColors.accent})`
              }}
            >
              <span
                className="font-bold"
                style={{ color: getTextColor(themeColors.primary) }}
              >
                C
              </span>
            </div>
            <div>
              <h1
                className="text-xl font-bold"
                style={{ color: textColor }}
              >
                {t.clientPortal.header.title}
              </h1>
              <p
                className="text-sm"
                style={{ color: subtextColor }}
              >
                {t.clientPortal.header.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="gap-2"
              onClick={openMessages}
              style={{
                borderColor: themeColors.primary,
                color: themeColors.primary
              }}
            >
              <MessageCircle className="h-4 w-4" />
              {t.clientPortal.header.messages}
            </Button>
            <Avatar
              style={{
                border: `2px solid ${themeColors.primary}`
              }}
            >
              <AvatarImage src="/api/placeholder/32/32" alt="Client" />
              <AvatarFallback
                style={{
                  backgroundColor: getBorderColor(themeColors.primary, '20'),
                  color: themeColors.primary
                }}
              >
                TC
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortalHeader 