import { useState } from 'react'

export interface TimesheetEntry {
  date: string
  hours: number
  task: string
}

interface FormData {
  week: string
  projectId: string
  projectName: string
  totalHours: number
  hourlyRate: number
  submittedBy: string
}

const emptyForm: FormData = {
  week: '',
  projectId: '',
  projectName: '',
  totalHours: 0,
  hourlyRate: 0,
  submittedBy: '',
}

export function useAddTimesheetForm(
  projects: any[],
  onSubmit: (timesheet: any) => void
) {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [entries, setEntries] = useState<TimesheetEntry[]>([{ date: '', hours: 0, task: '' }])

  const updateField = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleProjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const projectId = e.target.value
    const project = projects.find(p => p.id === projectId)
    setFormData(prev => ({ ...prev, projectId, projectName: project?.name || '' }))
  }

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

    const total = newEntries.reduce((sum, entry) => sum + (Number(entry.hours) || 0), 0)
    setFormData(prev => ({ ...prev, totalHours: total }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onSubmit({
      ...formData,
      projectId: parseInt(formData.projectId),
      breakdown: entries.map(entry => ({
        date: entry.date,
        hours: Number(entry.hours),
        task: entry.task
      }))
    })

    setFormData(emptyForm)
    setEntries([{ date: '', hours: 0, task: '' }])
  }

  return {
    formData,
    entries,
    updateField,
    handleProjectChange,
    handleAddEntry,
    handleRemoveEntry,
    handleEntryChange,
    handleSubmit,
  }
}
