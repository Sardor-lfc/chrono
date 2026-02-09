"use client"

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, UserPlus } from 'lucide-react'
import { TeamMemberFormData } from '../types'
import { useAddTeamMember } from '../hooks/useTeamMemberForm'
import { TIMING } from '../constants'
import FormMessage from './FormMessage'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface AddTeamMemberFormProps {
  onTeamMemberAdded: () => void
}

const AddTeamMemberForm: React.FC<AddTeamMemberFormProps> = ({ onTeamMemberAdded }) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<TeamMemberFormData>({
    firstName: '',
    email: '',
    teamOfWork: ''
  })
  const [customTeamOfWork, setCustomTeamOfWork] = useState('')

  const { addTeamMember, loading, message, setMessage } = useAddTeamMember(onTeamMemberAdded)

  // team options with translated labels
  const teamOptions = [
    { value: 'backend', label: t.teamDashboard.teams.backend },
    { value: 'frontend', label: t.teamDashboard.teams.frontend },
    { value: 'product_manager', label: t.teamDashboard.teams.productManager },
    { value: 'design', label: t.teamDashboard.teams.design },
    { value: 'devops', label: t.teamDashboard.teams.devops },
    { value: 'qa', label: t.teamDashboard.teams.qa },
    { value: 'other', label: t.teamDashboard.teams.other },
  ]

  const handleInputChange = (field: keyof TeamMemberFormData, value: string) => {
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

  const resetForm = () => {
    setFormData({ firstName: '', email: '', teamOfWork: '' })
    setCustomTeamOfWork('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await addTeamMember(formData)
    if (success) {
      resetForm()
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
          className="shadow-lg"
          style={{
            backgroundColor: themeColors.primary,
            color: getTextColor(themeColors.primary)
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          {t.teamDashboard.addMember.button}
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
            <UserPlus className="h-5 w-5" style={{ color: themeColors.primary }} />
            {t.teamDashboard.addMember.title}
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
            <Select onValueChange={handleTeamOfWorkChange} required>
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
              {t.teamDashboard.addMember.cancel}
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
              {loading ? t.teamDashboard.addMember.adding : t.teamDashboard.addMember.addMember}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTeamMemberForm 