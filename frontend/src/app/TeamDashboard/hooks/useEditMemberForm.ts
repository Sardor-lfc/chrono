import { useState, useEffect } from 'react'
import { TeamMember } from '../types'
import { useUpdateTeamMember } from './useTeamMemberForm'
import { TIMING } from '../constants'

const STANDARD_TEAMS = ['backend', 'frontend', 'product_manager', 'design', 'devops', 'qa', 'other']

export function useEditMemberForm(member: TeamMember, onTeamMemberUpdated: () => void) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    teamOfWork: '',
    currentTask: '',
    hoursToday: 0,
    workload: 0,
    status: 'active'
  })
  const [customTeamOfWork, setCustomTeamOfWork] = useState('')

  const { updateMember, loading, message, setMessage } = useUpdateTeamMember(onTeamMemberUpdated)

  useEffect(() => {
    if (!member) return

    setFormData({
      firstName: member.firstName || '',
      email: member.email || '',
      teamOfWork: member.teamOfWork || '',
      currentTask: member.currentTask || '',
      hoursToday: member.hoursToday || 0,
      workload: member.workload || 0,
      status: member.status || 'active'
    })

    // a team that isn't one of the presets goes into the custom field
    if (member.teamOfWork && !STANDARD_TEAMS.includes(member.teamOfWork)) {
      setCustomTeamOfWork(member.teamOfWork)
    }
  }, [member])

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleTeamOfWorkChange = (value: string) => {
    setFormData(prev => ({ ...prev, teamOfWork: value === 'other' ? customTeamOfWork : value }))
  }

  const handleCustomTeamOfWorkChange = (value: string) => {
    setCustomTeamOfWork(value)
    if (formData.teamOfWork === 'other' || customTeamOfWork) {
      setFormData(prev => ({ ...prev, teamOfWork: value }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await updateMember(Number(member.id), formData, member)
    if (success) {
      setTimeout(() => {
        setOpen(false)
        setMessage(null)
      }, TIMING.DIALOG_CLOSE_DELAY)
    }
  }

  return {
    open,
    setOpen,
    formData,
    customTeamOfWork,
    loading,
    message,
    handleInputChange,
    handleTeamOfWorkChange,
    handleCustomTeamOfWorkChange,
    handleSubmit
  }
}
