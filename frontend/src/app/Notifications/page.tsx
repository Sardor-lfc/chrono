'use client'

import { NotificationList } from './components'
import { useTheme } from '@/contexts/ThemeContext'

export default function NotificationsPage() {
  const { themeColors } = useTheme()

  return (
    <div
      className="container mx-auto max-w-2xl py-4 sm:py-6 md:py-8 px-3 sm:px-4 min-h-screen"
      style={{ backgroundColor: themeColors.background }}
    >
      <NotificationList />
    </div>
  )
}
