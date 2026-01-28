"use client"

import React from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { RiskFactor } from '../../types'

interface RiskFactorListProps {
  factors: RiskFactor[]
}

function RiskFactorItem({ factor }: { factor: RiskFactor }) {
  const { themeColors } = useTheme()
  const isOverThreshold = factor.impact === 'negative'
  const percentage = Math.min((factor.value / factor.threshold) * 100, 150)

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          {isOverThreshold ? (
            <XCircle className="h-4 w-4 text-red-500" />
          ) : (
            <CheckCircle className="h-4 w-4 text-green-500" />
          )}
          <span
            className="text-sm font-medium"
            style={{ color: getTextColor(themeColors.background) }}
          >
            {factor.name}
          </span>
        </div>
        <span
          className="text-sm"
          style={{ color: isOverThreshold ? '#ef4444' : '#22c55e' }}
        >
          {factor.value} / {factor.threshold} {factor.unit}
        </span>
      </div>

      <div
        className="relative h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: `${themeColors.secondary}20` }}
      >
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all"
          style={{
            width: `${Math.min(percentage, 100)}%`,
            backgroundColor: isOverThreshold ? '#ef4444' : '#22c55e'
          }}
        />
        {/* overflow indicator when value exceeds threshold */}
        {percentage > 100 && (
          <div
            className="absolute top-0 h-full rounded-r-full"
            style={{
              left: '100%',
              width: `${Math.min(percentage - 100, 50)}%`,
              backgroundColor: '#ef444480'
            }}
          />
        )}
      </div>

      <p
        className="text-xs mt-1"
        style={{ color: getSubtextColor(themeColors.background) }}
      >
        {factor.description}
      </p>
    </div>
  )
}

export default function RiskFactorList({ factors }: RiskFactorListProps) {
  const { themeColors } = useTheme()

  return (
    <div
      className="rounded-xl p-5"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <h3
        className="font-semibold mb-4"
        style={{ color: getTextColor(themeColors.background) }}
      >
        Risk Factor Analysis
      </h3>
      <div className="space-y-3">
        {factors.map(factor => (
          <RiskFactorItem key={factor.id} factor={factor} />
        ))}
      </div>
    </div>
  )
}
