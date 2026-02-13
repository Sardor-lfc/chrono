import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FolderKanban, Plus, Target } from 'lucide-react'
import type { Milestone } from '@/types/milestone'
import { Project } from '../../types'
import MilestoneItem from './MilestoneItem'
import { getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface Props {
  project: Project
  milestones: Milestone[]
  themeColors: ThemeColors
  textColor: string
  subtextColor: string
  onAdd: () => void
  onComplete: (m: Milestone) => void
  onReopen: (m: Milestone) => void
  onEdit: (m: Milestone) => void
  onDelete: (m: Milestone) => void
}

export default function MilestoneProjectCard({
  project,
  milestones,
  themeColors,
  textColor,
  subtextColor,
  onAdd,
  onComplete,
  onReopen,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const isEmpty = milestones.length === 0

  return (
    <Card
      className="shadow-lg"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
      }}
    >
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg" style={{ color: textColor }}>
          <FolderKanban className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" style={{ color: themeColors.primary }} />
          <span className="truncate">{project.name}</span>
        </CardTitle>
        <Button
          size="sm"
          onClick={onAdd}
          className="flex-shrink-0"
          style={{ backgroundColor: themeColors.primary, color: '#fff' }}
        >
          <Plus className="h-4 w-4 mr-1" />
          {t.clientPortal.milestones.addMilestone}
        </Button>
      </CardHeader>

      <CardContent>
        {isEmpty ? (
          <div className="text-center py-8" style={{ color: subtextColor }}>
            <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>{t.clientPortal.milestones.noMilestones}</p>
            <p className="text-sm">{t.clientPortal.milestones.noMilestonesHint}</p>
          </div>
        ) : (
          <div className="relative">
            <div
              className="absolute left-4 top-6 bottom-0 w-0.5"
              style={{ backgroundColor: getBorderColor(themeColors.secondary, '30') }}
            />
            {milestones.map((m) => (
              <MilestoneItem
                key={m.id}
                milestone={m}
                textColor={textColor}
                subtextColor={subtextColor}
                onComplete={() => onComplete(m)}
                onReopen={() => onReopen(m)}
                onEdit={() => onEdit(m)}
                onDelete={() => onDelete(m)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
