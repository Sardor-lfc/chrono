"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus } from 'lucide-react'
import { CreateClientData, Project, Team } from '../types/Client'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface AddClientFormProps {
  onAddClient: (clientData: CreateClientData) => void
  projects: Project[]
  teams: Team[]
}

export default function AddClientForm({ onAddClient, projects, teams }: AddClientFormProps) {
  // get theme colors from context
  const { themeColors } = useTheme()

  // calculate text colors based on background
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<CreateClientData>({
    name: '',
    hours: 0,
    hourlyRate: 0,
    projects: [],
    team: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAddClient(formData)
    setFormData({
      name: '',
      hours: 0,
      hourlyRate: 0,
      projects: [],
      team: ''
    })
    setOpen(false)
  }

  const handleCancel = () => {
    setFormData({
      name: '',
      hours: 0,
      hourlyRate: 0,
      projects: [],
      team: ''
    })
    setOpen(false)
  }

  const handleProjectSelect = (projectId: string) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.includes(projectId)
        ? prev.projects.filter(id => id !== projectId)
        : [...prev.projects, projectId]
    }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          style={{
            backgroundColor: themeColors.primary,
            color: getTextColor(themeColors.primary)
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Client
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[500px]"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: textColor }}>Add New Client</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Name */}
          <div className="space-y-2">
            <Label htmlFor="name" style={{ color: textColor }}>
              Client Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter client name"
              required
              style={{
                backgroundColor: themeColors.background,
                borderColor: getBorderColor(themeColors.accent, '30'),
                color: textColor
              }}
            />
          </div>

          {/* Hours and Rate */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hours" style={{ color: textColor }}>
                Maximum Hours
              </Label>
              <Input
                id="hours"
                type="number"
                value={formData.hours}
                onChange={(e) => setFormData(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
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
              <Label htmlFor="hourlyRate" style={{ color: textColor }}>
                Hourly Rate ($)
              </Label>
              <Input
                id="hourlyRate"
                type="number"
                step="0.01"
                value={formData.hourlyRate}
                onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: parseFloat(e.target.value) || 0 }))}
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

          {/* Projects Selection */}
          <div className="space-y-2">
            <Label htmlFor="projects" style={{ color: textColor }}>
              Projects
            </Label>
            <Select value="" onValueChange={(value) => handleProjectSelect(value)}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              >
                <SelectValue placeholder={`Select projects (${projects.length} available)`} />
              </SelectTrigger>
              <SelectContent
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30')
                }}
              >
                {projects.length === 0 ? (
                  <SelectItem value="no-projects" disabled>
                    No projects available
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
                        onClick={() => handleProjectSelect(projectId)}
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

          {/* Team Assignment */}
          <div className="space-y-2">
            <Label htmlFor="team" style={{ color: textColor }}>
              Assign Team
            </Label>
            <Select value={formData.team} onValueChange={(value) => setFormData(prev => ({ ...prev, team: value }))}>
              <SelectTrigger
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: getBorderColor(themeColors.accent, '30'),
                  color: textColor
                }}
              >
                <SelectValue placeholder="Select a team" />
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

          {/* Form Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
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
              Create Client
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
} 