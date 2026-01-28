"use client"

import React from 'react'
import { AlertCircle, Mail } from 'lucide-react'
import { DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { RiskLevel } from '../../types'
import { getRiskLevelColor } from '../../mockData'

interface MemberHeaderProps {
  name: string
  email: string
  department: string
  riskLevel: RiskLevel
}

export default function MemberHeader({ name, email, department, riskLevel }: MemberHeaderProps) {
  const { themeColors } = useTheme()
  const riskColors = getRiskLevelColor(riskLevel)
  const initials = name.split(' ').map(n => n[0]).join('')

  return (
    <DialogHeader>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback
              className="font-semibold text-xl"
              style={{
                backgroundColor: `${themeColors.primary}20`,
                color: themeColors.primary
              }}
            >
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <DialogTitle
              className="text-xl"
              style={{ color: getTextColor(themeColors.background) }}
            >
              {name}
            </DialogTitle>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="text-sm"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                {department}
              </span>
              <span style={{ color: getSubtextColor(themeColors.background) }}>•</span>
              <div
                className="flex items-center gap-1 text-sm"
                style={{ color: getSubtextColor(themeColors.background) }}
              >
                <Mail className="h-3 w-3" />
                {email}
              </div>
            </div>
          </div>
        </div>
        <Badge
          className={`${riskColors.bg} ${riskColors.text} border ${riskColors.border} text-sm px-3 py-1`}
        >
          {riskLevel === 'critical' && <AlertCircle className="h-4 w-4 mr-1" />}
          {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
        </Badge>
      </div>
    </DialogHeader>
  )
}
