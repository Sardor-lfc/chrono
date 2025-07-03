"use client"

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, UserPlus } from 'lucide-react'
import { TeamMemberFormData } from '../types'
import { createTeamMember } from '@/lib/api'

interface AddTeamMemberFormProps {
  onTeamMemberAdded: () => void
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

const AddTeamMemberForm: React.FC<AddTeamMemberFormProps> = ({ onTeamMemberAdded }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [formData, setFormData] = useState<TeamMemberFormData>({
    firstName: '',
    email: '',
    teamOfWork: ''
  })
  const [customTeamOfWork, setCustomTeamOfWork] = useState('')

  const handleInputChange = (field: keyof TeamMemberFormData, value: string) => {
    setFormData((prev: TeamMemberFormData) => ({
      ...prev,
      [field]: value
    }))
  }

  const handleTeamOfWorkChange = (value: string) => {
    setFormData((prev: TeamMemberFormData) => ({
      ...prev,
      teamOfWork: value === 'other' ? customTeamOfWork : value
    }))
  }

  const handleCustomTeamOfWorkChange = (value: string) => {
    setCustomTeamOfWork(value)
    if (formData.teamOfWork === 'other' || customTeamOfWork) {
      setFormData((prev: TeamMemberFormData) => ({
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
      const teamMemberData = {
        firstName: formData.firstName.trim(),
        email: formData.email.trim(),
        teamOfWork: formData.teamOfWork.trim()
      }
      
      await createTeamMember(teamMemberData)
      setMessage({ type: 'success', text: 'Team member added successfully!' })
      
      // Reset form
      setFormData({
        firstName: '',
        email: '',
        teamOfWork: ''
      })
      setCustomTeamOfWork('')
      
      // Callback to refresh the team members list
      onTeamMemberAdded()
      
      // Close dialog after a short delay
      setTimeout(() => {
        setOpen(false)
        setMessage(null)
      }, 1500)
      
    } catch (error) {
      console.error('Error adding team member:', error)
      setMessage({ type: 'error', text: 'Failed to add team member. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="sm" 
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Team Member
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Add New Team Member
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
            <Select onValueChange={handleTeamOfWorkChange} required>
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
              {loading ? 'Adding...' : 'Add Member'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default AddTeamMemberForm 