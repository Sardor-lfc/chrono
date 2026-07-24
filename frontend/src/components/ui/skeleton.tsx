'use client'

import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  // extra tailwind classes for sizing (h-4, w-1/2 etc)
  className?: string
  rounded?: boolean
}

// basic shimmer block. uses theme border color so it looks right in every theme
export function Skeleton({ className = '', rounded = true, style, ...props }: SkeletonProps) {
  const { themeColors } = useTheme()
  return (
    <div
      className={`animate-pulse ${rounded ? 'rounded' : ''} ${className}`}
      style={{ backgroundColor: themeColors.border, ...style }}
      {...props}
    />
  )
}

// a card shaped placeholder, we reused this alot across list/grid pages
export function SkeletonCard({ className = '', lines = 3 }: { className?: string; lines?: number }) {
  const { themeColors } = useTheme()
  return (
    <div
      className={`animate-pulse rounded-lg p-4 space-y-3 ${className}`}
      style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, borderWidth: 1 }}
    >
      <div className="h-4 w-1/3 rounded" style={{ backgroundColor: themeColors.border }} />
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          className="h-3 rounded"
          style={{ backgroundColor: themeColors.border, width: `${90 - i * 15}%` }}
        />
      ))}
    </div>
  )
}

// grid of skeleton cards, count is how many placeholders to show
export function SkeletonGrid({
  count = 6,
  columns = 3,
  lines = 3,
}: {
  count?: number
  columns?: number
  lines?: number
}) {
  const colClass =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={`grid grid-cols-1 gap-4 ${colClass}`}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} lines={lines} />
      ))}
    </div>
  )
}

// rows placeholder for tables/lists
export function SkeletonList({ rows = 5 }: { rows?: number }) {
  const { themeColors } = useTheme()
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          className="animate-pulse flex items-center gap-4 rounded-lg p-4"
          style={{ backgroundColor: themeColors.cardBg, borderColor: themeColors.border, borderWidth: 1 }}
        >
          <div className="h-10 w-10 rounded-full shrink-0" style={{ backgroundColor: themeColors.border }} />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/4 rounded" style={{ backgroundColor: themeColors.border }} />
            <div className="h-3 w-2/3 rounded" style={{ backgroundColor: themeColors.border }} />
          </div>
          <div className="h-6 w-16 rounded" style={{ backgroundColor: themeColors.border }} />
        </div>
      ))}
    </div>
  )
}
