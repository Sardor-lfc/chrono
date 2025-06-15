"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus } from 'lucide-react'
import { CreateClientData, Project, Team } from '@/types/Client'

interface AddClientFormProps {
  onAddClient: (clientData: CreateClientData) => void
  projects: Project[]
  teams: Team[]
}

export default function AddClientForm({ onAddClient, projects, teams }: AddClientFormProps) {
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
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="h-4 w-4 mr-2" />
          Add New Client
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Client</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Client Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Client Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter client name"
              required
            />
          </div>

          {/* Hours and Rate */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hours">Maximum Hours</Label>
              <Input
                id="hours"
                type="number"
                value={formData.hours}
                onChange={(e) => setFormData(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
                placeholder="0"
                min="0"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
              <Input
                id="hourlyRate"
                type="number"
                step="0.01"
                value={formData.hourlyRate}
                onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: parseFloat(e.target.value) || 0 }))}
                placeholder="0.00"
                min="0"
                required
              />
            </div>
          </div>

          {/* Projects Selection */}
          <div className="space-y-2">
            <Label htmlFor="projects">Projects</Label>
            <Select value="" onValueChange={(value) => handleProjectSelect(value)}>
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
                        onClick={() => handleProjectSelect(projectId)}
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
            <Label htmlFor="team">Assign Team</Label>
            <Select value={formData.team} onValueChange={(value) => setFormData(prev => ({ ...prev, team: value }))}>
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
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Create Client
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
} 