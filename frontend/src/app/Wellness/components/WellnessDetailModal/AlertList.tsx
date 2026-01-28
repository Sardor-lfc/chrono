"use client"

import React from 'react'
import { AlertCircle, Clock, Calendar, Moon, Coffee } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { WellnessAlert } from '../../types'

const alertTypeIcons: Record<string, typeof Clock> = {
  overtime: Clock,
  weekend_work: Calendar,
  late_nights: Moon,
  no_breaks: Coffee,
  vacation: Calendar,
  workload: AlertCircle
}

interface AlertListProps {
  alerts: WellnessAlert[]
}

export default function AlertList({ alerts }: AlertListProps) {
  const { themeColors } = useTheme()

  if (alerts.length === 0) return null

  return (
    <div
      className="rounded-xl p-5"
      style={{
        backgroundColor: '#ef444410',
        border: '1px solid #ef444430'
      }}
    >
      <h3 className="font-semibold mb-4 text-red-500 flex items-center gap-2">
        <AlertCircle className="h-5 w-5" />
        Active Alerts ({alerts.length})
      </h3>
      <div className="space-y-2">
        {alerts.map(alert => {
          const Icon = alertTypeIcons[alert.type] || AlertCircle
          return (
            <div
              key={alert.id}
              className="flex items-start gap-3 p-3 rounded-lg"
              style={{ backgroundColor: `${themeColors.background}80` }}
            >
              <Icon className={`h-5 w-5 mt-0.5 ${alert.severity === 'critical' ? 'text-red-500' : 'text-orange-500'}`} />
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ color: getTextColor(themeColors.background) }}
                >
                  {alert.message}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: getSubtextColor(themeColors.background) }}
                >
                  Detected {new Date(alert.detectedAt).toLocaleString()}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
