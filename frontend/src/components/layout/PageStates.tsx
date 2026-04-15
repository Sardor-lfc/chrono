"use client"

import { ReactNode } from 'react'
import { Loader2, LucideIcon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/button'

interface PageLoadingProps {
  text?: string
}

export function PageLoading({ text = 'Loading...' }: PageLoadingProps) {
  const { themeColors } = useTheme()

  return (
    <div className="flex items-center justify-center py-12">
      <Loader2
        className="h-6 w-6 animate-spin mr-2"
        style={{ color: themeColors.primary }}
      />
      <span className="text-sm" style={{ color: themeColors.secondary }}>
        {text}
      </span>
    </div>
  )
}

interface PageErrorProps {
  title?: string
  message: string
  onRetry?: () => void
  retryText?: string
}

export function PageError({ title = 'Something went wrong', message, onRetry, retryText = 'Try again' }: PageErrorProps) {
  const { themeColors } = useTheme()

  return (
    <div
      className="rounded-xl p-4 sm:p-6"
      style={{
        backgroundColor: themeColors.cardBg,
        border: `1px solid ${themeColors.border}`
      }}
    >
      <h3 className="text-base sm:text-lg font-medium mb-2" style={{ color: themeColors.primary }}>
        {title}
      </h3>
      <p className="text-sm" style={{ color: themeColors.secondary }}>{message}</p>
      {onRetry && (
        <Button
          onClick={onRetry}
          className="mt-3"
          variant="outline"
          size="sm"
          style={{ borderColor: themeColors.primary, color: themeColors.primary }}
        >
          {retryText}
        </Button>
      )}
    </div>
  )
}

interface PageEmptyProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: ReactNode
}

export function PageEmpty({ icon: Icon, title, description, action }: PageEmptyProps) {
  const { themeColors } = useTheme()

  return (
    <div
      className="rounded-xl p-8 sm:p-12 text-center"
      style={{
        backgroundColor: themeColors.cardBg,
        border: `1px solid ${themeColors.border}`
      }}
    >
      {Icon && (
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: themeColors.primary + '10' }}
        >
          <Icon className="w-7 h-7" style={{ color: themeColors.primary }} />
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2" style={{ color: themeColors.primary }}>
        {title}
      </h3>
      {description && (
        <p className="text-sm max-w-md mx-auto" style={{ color: themeColors.secondary }}>
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
