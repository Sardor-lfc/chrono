"use client"

import React from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { useTheme } from '@/contexts/ThemeContext'
import { TeamMemberWellness } from '../../types'
import { getScoreColor } from '../../mockData'
import MemberHeader from './MemberHeader'
import ScoreCard from './ScoreCard'
import TrendChart from './TrendChart'
import RiskFactorList from './RiskFactorList'
import AlertList from './AlertList'
import RecommendationList from './RecommendationList'

interface WellnessDetailModalProps {
  member: TeamMemberWellness | null
  open: boolean
  onClose: () => void
}

export default function WellnessDetailModal({ member, open, onClose }: WellnessDetailModalProps) {
  const { themeColors } = useTheme()

  if (!member) return null

  const scoreColor = getScoreColor(member.wellnessScore)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: themeColors.background,
          borderColor: `${themeColors.secondary}30`
        }}
      >
        <MemberHeader
          name={member.name}
          email={member.email}
          department={member.department}
          riskLevel={member.riskLevel}
        />

        <div className="space-y-6 mt-4">
          <ScoreCard
            score={member.wellnessScore}
            previousScore={member.previousScore}
            scoreColor={scoreColor}
          />

          <TrendChart
            trends={member.trends}
            scoreColor={scoreColor}
          />

          <RiskFactorList factors={member.riskFactors} />

          <AlertList alerts={member.alerts} />

          <RecommendationList recommendations={member.recommendations} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
