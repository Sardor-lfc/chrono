"use client"

import React from 'react'
import { Plus } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import { getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { MemberWellness } from '../../types'
import { getScoreColor } from '../../utils'
import MemberHeader from './MemberHeader'
import ScoreCard from './ScoreCard'
import TrendChart from './TrendChart'
import RiskFactorList from './RiskFactorList'
import AlertList from './AlertList'
import RecommendationList from './RecommendationList'

interface WellnessDetailModalProps {
  member: MemberWellness | null
  open: boolean
  onClose: () => void
  onLogHours: () => void
}

export default function WellnessDetailModal({ member, open, onClose, onLogHours }: WellnessDetailModalProps) {
  const { themeColors } = useTheme()

  if (!member) return null

  const scoreColor = getScoreColor(member.wellnessScore)
  const hasData = member.loggedDays > 0

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: themeColors.background, borderColor: `${themeColors.secondary}30` }}
      >
        <MemberHeader
          name={member.name}
          email={member.email}
          department={member.department}
          riskLevel={member.riskLevel}
          showRisk={hasData}
        />

        {!hasData ? (
          <div className="py-10 text-center space-y-4">
            <p className="text-sm" style={{ color: getSubtextColor(themeColors.background) }}>
              {member.self
                ? 'You have not tracked any time in the last week, so there is nothing to score.'
                : 'No hours have been logged for this member in the last week.'}
            </p>
            {!member.self && (
              <Button onClick={onLogHours} className="gap-2" style={{ backgroundColor: themeColors.primary }}>
                <Plus className="h-4 w-4" />
                Log hours
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-6 mt-4">
            <ScoreCard
              score={member.wellnessScore}
              previousScore={member.previousScore}
              scoreColor={scoreColor}
              trackedHours={member.trackedHours}
              loggedDays={member.loggedDays}
            />
            <TrendChart trends={member.trends} scoreColor={scoreColor} />
            <RiskFactorList factors={member.riskFactors} />
            <AlertList alerts={member.alerts} />
            <RecommendationList recommendations={member.recommendations} />

            {!member.self && (
              <Button variant="outline" onClick={onLogHours} className="gap-2 w-full">
                <Plus className="h-4 w-4" />
                Log more hours
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
