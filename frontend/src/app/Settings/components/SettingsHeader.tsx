import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Settings, Save, Download, Upload, User } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface UserProfileData {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  jobTitle?: string;
  company?: string;
  timezone?: string;
  dateJoined?: string;
  lastLogin?: string;
  phoneNumber?: string;
  bio?: string;
}

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface SettingsHeaderProps {
  userProfile: UserProfileData
  onSave: () => void
  onExport: () => void
  onImport: () => void
  themeColors: ThemeColors
}

const SettingsHeader: React.FC<SettingsHeaderProps> = ({
  userProfile,
  onSave,
  onExport,
  onImport,
  themeColors
}) => {
  const { t } = useTranslation()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  // check if background is dark by checking brightness
  const isDark = (color: string) => {
    const hex = color.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    return brightness < 128
  }

  const textColor = isDark(themeColors.background) ? '#fff' : '#111'
  const subtextColor = isDark(themeColors.background) ? '#e5e5e5' : '#666'

  return (
    <div
      className="backdrop-blur-sm border-b shadow-sm transition-colors duration-300"
      style={{
        backgroundColor: `${themeColors.background}cc`,
        borderColor: themeColors.accent + '30'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="h-12 w-12 rounded-xl flex items-center justify-center transition-colors duration-300"
              style={{ backgroundColor: themeColors.primary }}
            >
              <Settings className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold transition-colors" style={{ color: textColor }}>
                {t.settings.title}
              </h1>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>
                {t.settings.subtitle}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Avatar
                className="h-10 w-10 border-2 shadow-sm transition-colors"
                style={{ borderColor: themeColors.accent }}
              >
                <AvatarImage
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="object-cover"
                />
                <AvatarFallback
                  className="text-white font-semibold transition-colors"
                  style={{ backgroundColor: themeColors.primary }}
                >
                  {getInitials(userProfile.name)}
                </AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-semibold transition-colors" style={{ color: textColor }}>
                  {userProfile.name}
                </p>
                <p className="transition-colors" style={{ color: subtextColor }}>
                  {userProfile.email}
                </p>
                {userProfile.jobTitle && (
                  <p className="text-xs transition-colors" style={{ color: subtextColor }}>
                    {userProfile.jobTitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onExport}
                className="gap-2 transition-colors hover:opacity-80"
                style={{
                  borderColor: themeColors.accent,
                  color: textColor,
                  backgroundColor: `${themeColors.background}99`
                }}
              >
                <Download className="h-4 w-4" />
                {t.settings.export}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onImport}
                className="gap-2 transition-colors hover:opacity-80"
                style={{
                  borderColor: themeColors.accent,
                  color: textColor,
                  backgroundColor: `${themeColors.background}99`
                }}
              >
                <Upload className="h-4 w-4" />
                {t.settings.import}
              </Button>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsHeader 