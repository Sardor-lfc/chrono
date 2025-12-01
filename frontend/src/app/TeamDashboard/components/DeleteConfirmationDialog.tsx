"use client"

import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Trash2, AlertTriangle } from 'lucide-react'
import { TeamMember } from '../types'
import { useDeleteTeamMember } from '../hooks/useTeamMemberForm'
import { TIMING } from '../constants'
import FormMessage from './FormMessage'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'

interface DeleteConfirmationDialogProps {
  member: TeamMember
  onTeamMemberDeleted: () => void
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({ member, onTeamMemberDeleted }) => {
  const { themeColors } = useTheme()
  const [open, setOpen] = useState(false)

  const { deleteMember, loading, message, setMessage } = useDeleteTeamMember(onTeamMemberDeleted)

  const handleDelete = async () => {
    const success = await deleteMember(Number(member.id))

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
          className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-200"
          style={{
            borderColor: themeColors.accent
          }}
        >
          <Trash2 className="h-4 w-4 text-red-600" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[425px]"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.accent
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Delete Team Member
          </DialogTitle>
          <DialogDescription style={{ color: getSubtextColor(themeColors.background) }}>
            Are you sure you want to delete <span className="font-semibold">{member.firstName}</span>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {message && <FormMessage type={message.type} text={message.text} />}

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
            style={{
              borderColor: themeColors.accent,
              color: themeColors.primary
            }}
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