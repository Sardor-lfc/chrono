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
      <div className="max-w-7xl mx-auto px-3 py-2.5 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <div
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.accent})`
              }}
            >
              <span
                className="font-bold text-sm sm:text-base"
                style={{ color: getTextColor(themeColors.primary) }}
              >
                C
              </span>
            </div>
            <div className="min-w-0">
              <h1
                className="text-sm sm:text-xl font-bold truncate"
                style={{ color: textColor }}
              >
                {t.clientPortal.header.title}
              </h1>
              <p
                className="text-[11px] sm:text-sm truncate"
                style={{ color: subtextColor }}
              >
                {t.clientPortal.header.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 sm:gap-2 h-8 sm:h-9 px-2.5 sm:px-3"
              onClick={openMessages}
              style={{
                borderColor: themeColors.primary,
                color: themeColors.primary
              }}
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t.clientPortal.header.messages}</span>
            </Button>
            <Avatar
              className="h-8 w-8 sm:h-10 sm:w-10"
              style={{
                border: `2px solid ${themeColors.primary}`
              }}
            >
              <AvatarImage src="/api/placeholder/32/32" alt="Client" />
              <AvatarFallback
                className="text-xs sm:text-sm"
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