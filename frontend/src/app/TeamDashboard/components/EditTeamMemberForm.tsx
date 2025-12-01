"use client"

import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Edit2 } from 'lucide-react'
import { TeamMember } from '../types'
import { useUpdateTeamMember } from '../hooks/useTeamMemberForm'
import { TEAM_WORK_OPTIONS, STATUS_OPTIONS, FIELD_LIMITS, TIMING } from '../constants'
import FormMessage from './FormMessage'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'

interface EditTeamMemberFormProps {
  member: TeamMember
  onTeamMemberUpdated: () => void
}

const EditTeamMemberForm: React.FC<EditTeamMemberFormProps> = ({ member, onTeamMemberUpdated }) => {
  const { themeColors } = useTheme()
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

  // Initialize form when member data changes
  useEffect(() => {
    if (member) {
      setFormData({
        firstName: member.firstName || '',
        email: member.email || '',
        teamOfWork: member.teamOfWork || '',
        currentTask: member.currentTask || '',
        hoursToday: member.hoursToday || 0,
        workload: member.workload || 0,
        status: member.status || 'active'
      })

      const isStandardTeam = TEAM_WORK_OPTIONS.some(option => option.value === member.teamOfWork)
      if (!isStandardTeam && member.teamOfWork) {
        setCustomTeamOfWork(member.teamOfWork)
      }
    }
  }, [member])

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleTeamOfWorkChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      teamOfWork: value === 'other' ? customTeamOfWork : value
    }))
  }

  const handleCustomTeamOfWorkChange = (value: string) => {
    setCustomTeamOfWork(value)
    if (formData.teamOfWork === 'other' || customTeamOfWork) {
      setFormData(prev => ({
        ...prev,
        teamOfWork: value
      }))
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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="h-8 w-8 p-0"
          style={{
            borderColor: themeColors.accent,
            color: themeColors.primary
          }}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[425px]"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.accent
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="flex items-center gap-2"
            style={{ color: getTextColor(themeColors.background) }}
          >
            <Edit2 className="h-5 w-5" style={{ color: themeColors.primary }} />
            Edit Team Member
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {message && <FormMessage type={message.type} text={message.text} />}

          <div className="space-y-2">
            <Label htmlFor="firstName" style={{ color: getTextColor(themeColors.background) }}>
              First Name *
            </Label>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              placeholder="Enter first name"
              required
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.accent,
                color: getTextColor(themeColors.background)
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" style={{ color: getTextColor(themeColors.background) }}>
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter email address"
              required
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.accent,
                color: getTextColor(themeColors.background)
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teamOfWork" style={{ color: getTextColor(themeColors.background) }}>
              Team of Work *
            </Label>
            <Select value={formData.teamOfWork} onValueChange={handleTeamOfWorkChange}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              >
                <SelectValue placeholder="Select team of work" />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent
                }}
              >
                {TEAM_WORK_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    style={{ color: getTextColor(themeColors.background) }}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(formData.teamOfWork === 'other' || customTeamOfWork) && (
            <div className="space-y-2">
              <Label htmlFor="customTeamOfWork" style={{ color: getTextColor(themeColors.background) }}>
                Custom Team of Work
              </Label>
              <Input
                id="customTeamOfWork"
                type="text"
                value={customTeamOfWork}
                onChange={(e) => handleCustomTeamOfWorkChange(e.target.value)}
                placeholder="Enter custom team of work"
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="currentTask" style={{ color: getTextColor(themeColors.background) }}>
              Current Task
            </Label>
            <Input
              id="currentTask"
              type="text"
              value={formData.currentTask}
              onChange={(e) => handleInputChange('currentTask', e.target.value)}
              placeholder="Enter current task"
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.accent,
                color: getTextColor(themeColors.background)
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hoursToday" style={{ color: getTextColor(themeColors.background) }}>
                Hours Today
              </Label>
              <Input
                id="hoursToday"
                type="number"
                min={FIELD_LIMITS.HOURS_MIN}
                max={FIELD_LIMITS.HOURS_MAX}
                step={FIELD_LIMITS.HOURS_STEP}
                value={formData.hoursToday}
                onChange={(e) => handleInputChange('hoursToday', parseFloat(e.target.value) || 0)}
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="workload" style={{ color: getTextColor(themeColors.background) }}>
                Workload (%)
              </Label>
              <Input
                id="workload"
                type="number"
                min={FIELD_LIMITS.WORKLOAD_MIN}
                max={FIELD_LIMITS.WORKLOAD_MAX}
                value={formData.workload}
                onChange={(e) => handleInputChange('workload', parseInt(e.target.value) || 0)}
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" style={{ color: getTextColor(themeColors.background) }}>
              Status
            </Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              >
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent
                }}
              >
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    style={{ color: getTextColor(themeColors.background) }}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
              style={{
                borderColor: themeColors.accent,
                color: themeColors.primary
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1"
              style={{
                backgroundColor: themeColors.primary,
                color: getTextColor(themeColors.primary)
              }}
            >
              {loading ? 'Updating...' : 'Update Member'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditTeamMemberForm 