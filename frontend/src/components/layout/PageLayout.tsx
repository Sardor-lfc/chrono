"use client"

import { ReactNode } from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { LucideIcon } from 'lucide-react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  icon?: LucideIcon
  actions?: ReactNode
}

export function PageHeader({ title, subtitle, icon: Icon, actions }: PageHeaderProps) {
  const { themeColors } = useTheme()

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4 sm:mb-6">
      <div className="flex items-center gap-2 sm:gap-3">
        {Icon && (
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: themeColors.primary + '15' }}
          >
            <Icon className="w-5 h-5" style={{ color: themeColors.primary }} />
          </div>
        )}
        <div>
          <h1
            className="text-xl sm:text-2xl font-bold"
            style={{ color: themeColors.primary }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="text-xs sm:text-sm mt-0.5"
              style={{ color: themeColors.secondary }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 self-end sm:self-auto">{actions}</div>}
    </div>
  )
}

type MaxWidth = '2xl' | '5xl' | '7xl' | 'full'

const maxWidthMap: Record<MaxWidth, string> = {
  '2xl': 'max-w-2xl',
  '5xl': 'max-w-5xl',
  '7xl': 'max-w-7xl',
  'full': '',
}

interface PageLayoutProps {
  children: ReactNode
  maxWidth?: MaxWidth
  className?: string
}

export function PageLayout({ children, maxWidth = '7xl', className = '' }: PageLayoutProps) {
  const { themeColors } = useTheme()
  const widthClass = maxWidthMap[maxWidth]

  return (
    <div
      className={`min-h-screen p-3 sm:p-4 md:p-6 ${className}`}
      style={{ backgroundColor: themeColors.background }}
    >
      <div className={`${widthClass} mx-auto`}>
        {children}
      </div>
    </div>
  )
}
