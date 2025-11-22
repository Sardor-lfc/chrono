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
import { TEAM_WORK_OPTIONS, TIMING } from '../constants'
import FormMessage from './FormMessage'

interface AddTeamMemberFormProps {
  onTeamMemberAdded: () => void
}

const AddTeamMemberForm: React.FC<AddTeamMemberFormProps> = ({ onTeamMemberAdded }) => {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<TeamMemberFormData>({
    firstName: '',
    email: '',
    teamOfWork: ''
  })
  const [customTeamOfWork, setCustomTeamOfWork] = useState('')

  const { addTeamMember, loading, message, setMessage } = useAddTeamMember(onTeamMemberAdded)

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
          {message && <FormMessage type={message.type} text={message.text} />}
          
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
                {TEAM_WORK_OPTIONS.map((option) => (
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