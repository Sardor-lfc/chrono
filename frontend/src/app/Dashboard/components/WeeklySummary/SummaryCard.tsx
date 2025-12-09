import React from 'react'
import { LucideIcon } from 'lucide-react'
import { ThemeColors } from './types'

// shared card wrapper used by all the summary cards
// keeps the styling consistent across the whole section

interface SummaryCardProps {
  title: string
  icon: LucideIcon
  themeColors: ThemeColors
  children: React.ReactNode
  badge?: string
  badgeColor?: string
}

export default function SummaryCard({
  title,
  icon: Icon,
  themeColors,
  children,
  badge,
  badgeColor = 'purple'
}: SummaryCardProps) {
  // map badge color name to tailwind classes
  const getBadgeClasses = () => {
    const colors: Record<string, string> = {
      purple: 'bg-purple-500/20 text-purple-600',
      blue: 'bg-blue-500/20 text-blue-600',
      green: 'bg-green-500/20 text-green-600',
      orange: 'bg-orange-500/20 text-orange-600',
    }
    return colors[badgeColor] || colors.purple
  }

  return (
    <div
      className="p-4 rounded-lg"
      style={{
        backgroundColor: `${themeColors.accent}10`,
        border: `1px solid ${themeColors.secondary}20`
      }}
    >
      {/* card header */}
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4" style={{ color: themeColors.accent }} />
        <h3 className="font-medium" style={{ color: themeColors.primary }}>
          {title}
        </h3>
        {badge && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getBadgeClasses()}`}>
            {badge}
          </span>
        )}
      </div>

      {/* card content */}
      {children}
    </div>
  )
}
