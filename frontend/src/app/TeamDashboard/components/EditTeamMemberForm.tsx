"use client"

import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Edit2 } from 'lucide-react'
import { TeamMember } from '../types'
import { updateTeamMember } from '@/lib/api'

interface EditTeamMemberFormProps {
  member: TeamMember
  onTeamMemberUpdated: () => void
}

const teamOfWorkOptions = [
  { value: 'backend', label: 'Backend Developer' },
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'product_manager', label: 'Product Manager' },
  { value: 'design', label: 'UI/UX Designer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'qa', label: 'Quality Assurance' },
  { value: 'other', label: 'Other' }
]

const EditTeamMemberForm: React.FC<EditTeamMemberFormProps> = ({ member, onTeamMemberUpdated }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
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

  // Initialize form data when member prop changes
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
      
      // Check if teamOfWork is a custom value
      const isStandardTeam = teamOfWorkOptions.some(option => option.value === member.teamOfWork)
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
    setMessage(null)
    
    if (!formData.firstName.trim() || !formData.email.trim() || !formData.teamOfWork.trim()) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' })
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' })
      return
    }

    setLoading(true)
    
    try {
      const updatedMemberData = {
        firstName: formData.firstName.trim(),
        email: formData.email.trim(),
        teamOfWork: formData.teamOfWork.trim(),
        currentTask: formData.currentTask.trim(),
        hoursToday: formData.hoursToday,
        workload: formData.workload,
        status: formData.status,
        dateAdded: member.dateAdded,
        lastSeen: member.lastSeen,
        avatar: member.avatar
      }
      
      await updateTeamMember(Number(member.id), updatedMemberData)
      setMessage({ type: 'success', text: 'Team member updated successfully!' })
      
      // Callback to refresh the team members list
      onTeamMemberUpdated()
      
      // Close dialog after a short delay
      setTimeout(() => {
        setOpen(false)
        setMessage(null)
      }, 1500)
      
    } catch (error) {
      console.error('Error updating team member:', error)
      setMessage({ type: 'error', text: 'Failed to update team member. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="sm" 
          variant="outline"
          className="h-8 w-8 p-0 hover:bg-blue-50"
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit2 className="h-5 w-5" />
            Edit Team Member
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {message && (
            <div className={`p-3 rounded-md text-sm ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {message.text}
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              placeholder="Enter first name"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="teamOfWork">Team of Work *</Label>
            <Select value={formData.teamOfWork} onValueChange={handleTeamOfWorkChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select team of work" />
              </SelectTrigger>
              <SelectContent>
                {teamOfWorkOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {(formData.teamOfWork === 'other' || customTeamOfWork) && (
            <div className="space-y-2">
              <Label htmlFor="customTeamOfWork">Custom Team of Work</Label>
              <Input
                id="customTeamOfWork"
                type="text"
                value={customTeamOfWork}
                onChange={(e) => handleCustomTeamOfWorkChange(e.target.value)}
                placeholder="Enter custom team of work"
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="currentTask">Current Task</Label>
            <Input
              id="currentTask"
              type="text"
              value={formData.currentTask}
              onChange={(e) => handleInputChange('currentTask', e.target.value)}
              placeholder="Enter current task"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hoursToday">Hours Today</Label>
              <Input
                id="hoursToday"
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={formData.hoursToday}
                onChange={(e) => handleInputChange('hoursToday', parseFloat(e.target.value) || 0)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="workload">Workload (%)</Label>
              <Input
                id="workload"
                type="number"
                min="0"
                max="100"
                value={formData.workload}
                onChange={(e) => handleInputChange('workload', parseInt(e.target.value) || 0)}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="away">Away</SelectItem>
                <SelectItem value="busy">Busy</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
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