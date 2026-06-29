import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, X } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { TimesheetEntry } from './useAddTimesheetForm'

interface Props {
  entries: TimesheetEntry[]
  onAdd: () => void
  onRemove: (index: number) => void
  onChange: (index: number, field: keyof TimesheetEntry, value: string | number) => void
}

const TimeBreakdownEntries: React.FC<Props> = ({ entries, onAdd, onRemove, onChange }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  const fieldStyle = {
    backgroundColor: themeColors.background,
    borderColor: getBorderColor(themeColors.accent, '30'),
    color: textColor
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label style={{ color: textColor }}>{t.clientPortal.addTimesheetForm.timeBreakdown}</Label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onAdd}
          style={{ borderColor: themeColors.primary, color: themeColors.primary }}
        >
          <Plus className="h-4 w-4 mr-2" />
          {t.clientPortal.addTimesheetForm.addEntry}
        </Button>
      </div>

      {entries.map((entry, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row gap-2 sm:items-end p-2 sm:p-0 rounded-lg sm:rounded-none"
          style={{ backgroundColor: `${getBorderColor(themeColors.secondary, '05')}` }}
        >
          <div className="flex-1">
            <Label className="text-xs sm:text-sm" style={{ color: textColor }}>
              {t.clientPortal.addTimesheetForm.date}
            </Label>
            <Input
              type="date"
              value={entry.date}
              onChange={(e) => onChange(index, 'date', e.target.value)}
              required
              style={fieldStyle}
            />
          </div>
          <div className="flex gap-2 items-end">
            <div className="w-20 sm:w-24">
              <Label className="text-xs sm:text-sm" style={{ color: textColor }}>
                {t.clientPortal.addTimesheetForm.hours}
              </Label>
              <Input
                type="number"
                step="0.5"
                value={entry.hours || ''}
                onChange={(e) => onChange(index, 'hours', Number(e.target.value))}
                required
                style={fieldStyle}
              />
            </div>
            <div className="flex-1">
              <Label className="text-xs sm:text-sm" style={{ color: textColor }}>
                {t.clientPortal.addTimesheetForm.task}
              </Label>
              <Input
                placeholder={t.clientPortal.addTimesheetForm.taskPlaceholder}
                value={entry.task}
                onChange={(e) => onChange(index, 'task', e.target.value)}
                required
                style={fieldStyle}
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="flex-shrink-0"
              onClick={() => onRemove(index)}
              disabled={entries.length === 1}
              style={{ color: entries.length === 1 ? subtextColor : themeColors.accent }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TimeBreakdownEntries
