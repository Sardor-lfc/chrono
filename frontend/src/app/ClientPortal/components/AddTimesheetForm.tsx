import React from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useAddTimesheetForm } from './timesheet-form/useAddTimesheetForm'
import TimesheetDetailsFields from './timesheet-form/TimesheetDetailsFields'
import TimeBreakdownEntries from './timesheet-form/TimeBreakdownEntries'
import TimesheetSummary from './timesheet-form/TimesheetSummary'

interface AddTimesheetFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (timesheet: any) => void
  projects: any[]
}

const AddTimesheetForm: React.FC<AddTimesheetFormProps> = ({ isOpen, onClose, onSubmit, projects }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const {
    formData,
    entries,
    updateField,
    handleProjectChange,
    handleAddEntry,
    handleRemoveEntry,
    handleEntryChange,
    handleSubmit,
  } = useAddTimesheetForm(projects, onSubmit)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: textColor }}>
            {t.clientPortal.addTimesheetForm.title}
          </DialogTitle>
          <DialogDescription style={{ color: subtextColor }}>
            {t.clientPortal.addTimesheetForm.description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <TimesheetDetailsFields
            week={formData.week}
            projectId={formData.projectId}
            hourlyRate={formData.hourlyRate}
            submittedBy={formData.submittedBy}
            projects={projects}
            onFieldChange={updateField}
            onProjectChange={handleProjectChange}
          />

          <TimeBreakdownEntries
            entries={entries}
            onAdd={handleAddEntry}
            onRemove={handleRemoveEntry}
            onChange={handleEntryChange}
          />

          <TimesheetSummary totalHours={formData.totalHours} hourlyRate={formData.hourlyRate} />

          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              style={{ borderColor: themeColors.accent, color: themeColors.accent }}
            >
              {t.clientPortal.addTimesheetForm.cancel}
            </Button>
            <Button
              type="submit"
              style={{ backgroundColor: themeColors.primary, color: getTextColor(themeColors.primary) }}
            >
              {t.clientPortal.addTimesheetForm.createTimesheet}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTimesheetForm
