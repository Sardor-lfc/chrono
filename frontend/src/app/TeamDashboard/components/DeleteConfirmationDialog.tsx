"use client"

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Trash2, AlertTriangle } from 'lucide-react'
import { TeamMember } from '../types'
import { deleteTeamMember } from '@/lib/api'

interface DeleteConfirmationDialogProps {
  member: TeamMember
  onTeamMemberDeleted: () => void
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({ member, onTeamMemberDeleted }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleDelete = async () => {
    setMessage(null)
    setLoading(true)
    
    try {
      await deleteTeamMember(Number(member.id))
      setMessage({ type: 'success', text: 'Team member deleted successfully!' })
      
      // Callback to refresh the team members list
      onTeamMemberDeleted()
      
      // Close dialog after a short delay
      setTimeout(() => {
        setOpen(false)
        setMessage(null)
      }, 1500)
      
    } catch (error) {
      console.error('Error deleting team member:', error)
      setMessage({ type: 'error', text: 'Failed to delete team member. Please try again.' })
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
          className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-200"
        >
          <Trash2 className="h-4 w-4 text-red-600" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Delete Team Member
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <span className="font-semibold">{member.firstName}</span>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        
        {message && (
          <div className={`p-3 rounded-md text-sm ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}
        
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-2 rounded-full">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-800">This will permanently delete:</p>
              <ul className="text-sm text-red-700 mt-1">
                <li>• {member.firstName} ({member.email})</li>
                <li>• All associated data and history</li>
                <li>• This action cannot be undone</li>
              </ul>
            </div>
          </div>
        </div>
        
        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700"
          >
            {loading ? 'Deleting...' : 'Delete Member'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteConfirmationDialog 