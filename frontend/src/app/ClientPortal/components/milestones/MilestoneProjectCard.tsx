import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FolderKanban, Plus, Target } from 'lucide-react'
import type { Milestone } from '@/types/milestone'
import { Project } from '../../types'
import MilestoneItem from './MilestoneItem'
import { getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  project: Project
  milestones: Milestone[]
  themeColors: { background: string; primary: string; secondary: string; accent: string }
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
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2" style={{ color: textColor }}>
          <FolderKanban className="h-5 w-5" style={{ color: themeColors.primary }} />
          {project.name}
        </CardTitle>
        <Button
          size="sm"
          onClick={onAdd}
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
