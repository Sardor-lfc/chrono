import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  week: string
  projectId: string
  hourlyRate: number
  submittedBy: string
  projects: any[]
  onFieldChange: (field: 'week' | 'hourlyRate' | 'submittedBy', value: string | number) => void
  onProjectChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

const TimesheetDetailsFields: React.FC<Props> = ({
  week, projectId, hourlyRate, submittedBy, projects, onFieldChange, onProjectChange
}) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const fieldStyle = {
    backgroundColor: themeColors.background,
    borderColor: getBorderColor(themeColors.accent, '30'),
    color: textColor
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <Label htmlFor="week" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.week}
        </Label>
        <Input
          id="week"
          placeholder={t.clientPortal.addTimesheetForm.weekPlaceholder}
          value={week}
          onChange={(e) => onFieldChange('week', e.target.value)}
          required
          style={fieldStyle}
        />
      </div>

      <div>
        <Label htmlFor="project" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.project}
        </Label>
        <select
          id="project"
          className="w-full h-10 px-3 rounded-md border"
          value={projectId}
          onChange={onProjectChange}
          required
          style={fieldStyle}
        >
          <option value="">{t.clientPortal.addTimesheetForm.selectProject}</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="hourlyRate" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.hourlyRate}
        </Label>
        <Input
          id="hourlyRate"
          type="number"
          placeholder="85"
          value={hourlyRate || ''}
          onChange={(e) => onFieldChange('hourlyRate', Number(e.target.value))}
          required
          style={fieldStyle}
        />
      </div>

      <div>
        <Label htmlFor="submittedBy" style={{ color: textColor }}>
          {t.clientPortal.addTimesheetForm.submittedBy}
        </Label>
        <Input
          id="submittedBy"
          placeholder="John Doe"
          value={submittedBy}
          onChange={(e) => onFieldChange('submittedBy', e.target.value)}
          required
          style={fieldStyle}
        />
      </div>
    </div>
  )
}

export default TimesheetDetailsFields
