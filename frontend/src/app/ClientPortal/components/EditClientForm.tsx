"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CreateClientData, Project, Team } from '../types/Client'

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
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Client</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-6">
          {/* Client Name */}
          <div className="space-y-2">
            <Label htmlFor="edit-name">Client Name</Label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              placeholder="Enter client name"
              required
            />
          </div>

          {/* Hours and Rate */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-hours">Maximum Hours</Label>
              <Input
                id="edit-hours"
                type="number"
                value={formData.hours}
                onChange={(e) => onFormDataChange({ ...formData, hours: parseInt(e.target.value) || 0 })}
                placeholder="0"
                min="0"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-hourlyRate">Hourly Rate ($)</Label>
              <Input
                id="edit-hourlyRate"
                type="number"
                step="0.01"
                value={formData.hourlyRate}
                onChange={(e) => onFormDataChange({ ...formData, hourlyRate: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                min="0"
                required
              />
            </div>
          </div>

          {/* Projects Selection */}
          <div className="space-y-2">
            <Label htmlFor="edit-projects">Projects</Label>
            <Select value="" onValueChange={(value) => onProjectSelect(value)}>
              <SelectTrigger>
                <SelectValue placeholder={`Select projects (${projects.length} available)`} />
              </SelectTrigger>
              <SelectContent>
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
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm flex items-center"
                    >
                      {project?.name}
                      <button
                        type="button"
                        onClick={() => onProjectSelect(projectId)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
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
            <Label htmlFor="edit-team">Assign Team</Label>
            <Select value={formData.team} onValueChange={(value) => onFormDataChange({ ...formData, team: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a team" />
              </SelectTrigger>
              <SelectContent>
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
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Update Client
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
} 