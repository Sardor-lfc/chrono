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
import { FIELD_LIMITS, TIMING } from '../constants'
import FormMessage from './FormMessage'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface EditTeamMemberFormProps {
  member: TeamMember
  onTeamMemberUpdated: () => void
}

const EditTeamMemberForm: React.FC<EditTeamMemberFormProps> = ({ member, onTeamMemberUpdated }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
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

  const teamOptions = [
    { value: 'backend', label: t.teamDashboard.teams.backend },
    { value: 'frontend', label: t.teamDashboard.teams.frontend },
    { value: 'product_manager', label: t.teamDashboard.teams.productManager },
    { value: 'design', label: t.teamDashboard.teams.design },
    { value: 'devops', label: t.teamDashboard.teams.devops },
    { value: 'qa', label: t.teamDashboard.teams.qa },
    { value: 'other', label: t.teamDashboard.teams.other },
  ]

  const statusOptions = [
    { value: 'active', label: t.teamDashboard.statuses.active },
    { value: 'break', label: t.teamDashboard.statuses.break },
    { value: 'offline', label: t.teamDashboard.statuses.offline },
  ]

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

      const isStandardTeam = teamOptions.some(option => option.value === member.teamOfWork)
      if (!isStandardTeam && member.teamOfWork) {
        setCustomTeamOfWork(member.teamOfWork)
      }
    }
  }, [member])

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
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
        className="max-w-[95vw] sm:max-w-[425px]"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.accent
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="flex items-center gap-2 text-base sm:text-lg"
            style={{ color: getTextColor(themeColors.background) }}
          >
            <Edit2 className="h-5 w-5" style={{ color: themeColors.primary }} />
            {t.teamDashboard.editMember.title}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {message && <FormMessage type={message.type} text={message.text} />}

          <div className="space-y-2">
            <Label htmlFor="firstName" style={{ color: getTextColor(themeColors.background) }}>
              {t.teamDashboard.addMember.firstName} *
            </Label>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              placeholder={t.teamDashboard.addMember.enterFirstName}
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
              {t.teamDashboard.addMember.email} *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder={t.teamDashboard.addMember.enterEmail}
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
              {t.teamDashboard.addMember.teamOfWork} *
            </Label>
            <Select value={formData.teamOfWork} onValueChange={handleTeamOfWorkChange}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              >
                <SelectValue placeholder={t.teamDashboard.addMember.selectTeamOfWork} />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent
                }}
              >
                {teamOptions.map((option) => (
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
                {t.teamDashboard.addMember.customTeamOfWork}
              </Label>
              <Input
                id="customTeamOfWork"
                type="text"
                value={customTeamOfWork}
                onChange={(e) => handleCustomTeamOfWorkChange(e.target.value)}
                placeholder={t.teamDashboard.addMember.enterCustomTeam}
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
              {t.teamDashboard.editMember.currentTask}
            </Label>
            <Input
              id="currentTask"
              type="text"
              value={formData.currentTask}
              onChange={(e) => handleInputChange('currentTask', e.target.value)}
              placeholder={t.teamDashboard.editMember.enterCurrentTask}
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.accent,
                color: getTextColor(themeColors.background)
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="hoursToday" style={{ color: getTextColor(themeColors.background) }}>
                {t.teamDashboard.editMember.hoursToday}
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
                {t.teamDashboard.editMember.workload}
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
              {t.teamDashboard.editMember.status}
            </Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent,
                  color: getTextColor(themeColors.background)
                }}
              >
                <SelectValue placeholder={t.teamDashboard.editMember.selectStatus} />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.accent
                }}
              >
                {statusOptions.map((option) => (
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

          <div className="flex flex-col-reverse sm:flex-row gap-2 pt-4">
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
              {t.teamDashboard.editMember.cancel}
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
              {loading ? t.teamDashboard.editMember.updating : t.teamDashboard.editMember.updateMember}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditTeamMemberForm 