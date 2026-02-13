"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CreateClientData, Project, Team } from '../types/Client'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface EditClientFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (e: React.FormEvent) => void
  formData: CreateClientData
  onFormDataChange: (data: CreateClientData) => void
  projects: Project[]
  teams: Team[]
  onProjectSelect: (projectId: string) => void
}

export default function EditClientForm({
  isOpen,
  onClose,
  onSubmit,
  formData,
  onFormDataChange,
  projects,
  teams,
  onProjectSelect
}: EditClientFormProps) {
  const { t } = useTranslation()
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[500px]"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: textColor }}>{t.clientPortal.editClientForm.title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="edit-name" style={{ color: textColor }}>{t.clientPortal.editClientForm.clientName}</Label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              placeholder={t.clientPortal.editClientForm.clientNamePlaceholder}
              required
              style={{
                backgroundColor: themeColors.background,
                borderColor: getBorderColor(themeColors.accent, '30'),
                color: textColor
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-hours" style={{ color: textColor }}>{t.clientPortal.editClientForm.maxHours}</Label>
              <Input
                id="edit-hours"
                type="number"
                value={formData.hours}
                onChange={(e) => onFormDataChange({ ...formData, hours: parseInt(e.target.value) || 0 })}
                placeholder="0"
                min="0"
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-hourlyRate" style={{ color: textColor }}>{t.clientPortal.editClientForm.hourlyRate}</Label>
              <Input
                id="edit-hourlyRate"
                type="number"
                step="0.01"
                value={formData.hourlyRate}
                onChange={(e) => onFormDataChange({ ...formData, hourlyRate: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                min="0"
                required
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-projects" style={{ color: textColor }}>{t.clientPortal.editClientForm.projects}</Label>
            <Select value="" onValueChange={(value) => onProjectSelect(value)}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              >
                <SelectValue placeholder={`${t.clientPortal.editClientForm.selectProjects} (${projects.length} ${t.clientPortal.editClientForm.available})`} />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30')
                }}
              >
                {projects.length === 0 ? (
                  <SelectItem value="no-projects" disabled>
                    {t.clientPortal.editClientForm.noProjects}
                  </SelectItem>
                ) : (
                  projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {formData.projects.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.projects.map((projectId) => {
                  const project = projects.find(p => p.id === projectId)
                  return (
                    <div
                      key={projectId}
                      className="px-2 py-1 rounded-md text-sm flex items-center"
                      style={{
                        backgroundColor: getBorderColor(themeColors.primary, '20'),
                        color: themeColors.primary
                      }}
                    >
                      {project?.name}
                      <button
                        type="button"
                        onClick={() => onProjectSelect(projectId)}
                        className="ml-2"
                        style={{ color: themeColors.primary }}
                      >
                        ×
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-team" style={{ color: textColor }}>{t.clientPortal.editClientForm.assignTeam}</Label>
            <Select value={formData.team} onValueChange={(value) => onFormDataChange({ ...formData, team: value })}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              >
                <SelectValue placeholder={t.clientPortal.editClientForm.selectTeam} />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30')
                }}
              >
                {teams.map((team) => (
                  <SelectItem key={team.id} value={team.id}>
                    {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              style={{
                borderColor: themeColors.accent,
                color: themeColors.accent
              }}
            >
              {t.clientPortal.editClientForm.cancel}
            </Button>
            <Button
              type="submit"
              style={{
                backgroundColor: themeColors.primary,
                color: getTextColor(themeColors.primary)
              }}
            >
              {t.clientPortal.editClientForm.updateClient}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
} 