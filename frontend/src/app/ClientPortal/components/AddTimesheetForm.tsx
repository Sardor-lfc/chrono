import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, X } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface TimesheetEntry {
  date: string
  hours: number
  task: string
}

interface AddTimesheetFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (timesheet: any) => void
  projects: any[]
}

const AddTimesheetForm: React.FC<AddTimesheetFormProps> = ({ isOpen, onClose, onSubmit, projects }) => {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const [formData, setFormData] = useState({
    week: '',
    projectId: '',
    projectName: '',
    totalHours: 0,
    hourlyRate: 0,
    submittedBy: '',
  })

  const [entries, setEntries] = useState<TimesheetEntry[]>([
    { date: '', hours: 0, task: '' }
  ])

  const handleAddEntry = () => {
    setEntries([...entries, { date: '', hours: 0, task: '' }])
  }

  const handleRemoveEntry = (index: number) => {
    if (entries.length > 1) {
      setEntries(entries.filter((_, i) => i !== index))
    }
  }

  const handleEntryChange = (index: number, field: keyof TimesheetEntry, value: string | number) => {
    const newEntries = [...entries]
    newEntries[index] = { ...newEntries[index], [field]: value }
    setEntries(newEntries)

    // Auto-calculate total hours
    const total = newEntries.reduce((sum, entry) => sum + (Number(entry.hours) || 0), 0)
    setFormData({ ...formData, totalHours: total })
  }

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const projectId = e.target.value
    const project = projects.find(p => p.id === projectId)
    setFormData({
      ...formData,
      projectId: projectId,
      projectName: project?.name || ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const timesheetData = {
      ...formData,
      projectId: parseInt(formData.projectId),
      breakdown: entries.map(entry => ({
        date: entry.date,
        hours: Number(entry.hours),
        task: entry.task
      }))
    }

    onSubmit(timesheetData)

    // Reset form
    setFormData({
      week: '',
      projectId: '',
      projectName: '',
      totalHours: 0,
      hourlyRate: 0,
      submittedBy: '',
    })
    setEntries([{ date: '', hours: 0, task: '' }])
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: textColor }}>
            Add New Timesheet
          </DialogTitle>
          <DialogDescription style={{ color: subtextColor }}>
            Create a new timesheet for project time tracking
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="week" style={{ color: textColor }}>
                Week
              </Label>
              <Input
                id="week"
                placeholder="e.g., Jan 8-14, 2024"
                value={formData.week}
                onChange={(e) => setFormData({ ...formData, week: e.target.value })}
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              />
            </div>

            <div>
              <Label htmlFor="project" style={{ color: textColor }}>
                Project
              </Label>
              <select
                id="project"
                className="w-full h-10 px-3 rounded-md border"
                value={formData.projectId}
                onChange={handleProjectChange}
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="hourlyRate" style={{ color: textColor }}>
                Hourly Rate ($)
              </Label>
              <Input
                id="hourlyRate"
                type="number"
                placeholder="85"
                value={formData.hourlyRate || ''}
                onChange={(e) => setFormData({ ...formData, hourlyRate: Number(e.target.value) })}
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              />
            </div>

            <div>
              <Label htmlFor="submittedBy" style={{ color: textColor }}>
                Submitted By
              </Label>
              <Input
                id="submittedBy"
                placeholder="John Doe"
                value={formData.submittedBy}
                onChange={(e) => setFormData({ ...formData, submittedBy: e.target.value })}
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label style={{ color: textColor }}>Time Breakdown</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddEntry}
                style={{
                  borderColor: themeColors.primary,
                  color: themeColors.primary
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Entry
              </Button>
            </div>

            {entries.map((entry, index) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label style={{ color: textColor }}>Date</Label>
                  <Input
                    type="date"
                    value={entry.date}
                    onChange={(e) => handleEntryChange(index, 'date', e.target.value)}
                    required
                    style={{
                      backgroundColor: themeColors.background,
                      borderColor: getBorderColor(themeColors.accent, '30'),
                      color: textColor
                    }}
                  />
                </div>
                <div className="w-24">
                  <Label style={{ color: textColor }}>Hours</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={entry.hours || ''}
                    onChange={(e) => handleEntryChange(index, 'hours', Number(e.target.value))}
                    required
                    style={{
                      backgroundColor: themeColors.background,
                      borderColor: getBorderColor(themeColors.accent, '30'),
                      color: textColor
                    }}
                  />
                </div>
                <div className="flex-1">
                  <Label style={{ color: textColor }}>Task</Label>
                  <Input
                    placeholder="Task description"
                    value={entry.task}
                    onChange={(e) => handleEntryChange(index, 'task', e.target.value)}
                    required
                    style={{
                      backgroundColor: themeColors.background,
                      borderColor: getBorderColor(themeColors.accent, '30'),
                      color: textColor
                    }}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveEntry(index)}
                  disabled={entries.length === 1}
                  style={{
                    color: entries.length === 1 ? subtextColor : themeColors.accent
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: getBorderColor(themeColors.secondary, '15'),
              border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
            }}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium" style={{ color: textColor }}>
                Total Hours:
              </span>
              <span
                className="text-2xl font-bold"
                style={{ color: themeColors.primary }}
              >
                {formData.totalHours}h
              </span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="font-medium" style={{ color: textColor }}>
                Total Amount:
              </span>
              <span
                className="text-2xl font-bold"
                style={{ color: themeColors.accent }}
              >
                ${(formData.totalHours * formData.hourlyRate).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              style={{
                borderColor: themeColors.accent,
                color: themeColors.accent
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              style={{
                backgroundColor: themeColors.primary,
                color: getTextColor(themeColors.primary)
              }}
            >
              Create Timesheet
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTimesheetForm
