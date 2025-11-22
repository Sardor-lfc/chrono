import { useState } from 'react'
import { createTeamMember, updateTeamMember, deleteTeamMember } from '@/lib/api'
import { validateTeamMemberForm } from '../validators'
import { TeamMemberFormData, TeamMember } from '../types'
import { MESSAGES, TIMING } from '../constants'

type MessageType = { type: 'success' | 'error', text: string } | null

// Hook for adding a new team member
export const useAddTeamMember = (onSuccess: () => void) => {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<MessageType>(null)

  const addTeamMember = async (formData: TeamMemberFormData): Promise<boolean> => {
    setMessage(null)

    const validationError = validateTeamMemberForm(
      formData.firstName,
      formData.email,
      formData.teamOfWork
    )

    if (validationError) {
      setMessage({ type: 'error', text: validationError })
      return false
    }

    setLoading(true)

    try {
      const cleanedData = {
        firstName: formData.firstName.trim(),
        email: formData.email.trim(),
        teamOfWork: formData.teamOfWork.trim()
      }

      await createTeamMember(cleanedData)
      setMessage({ type: 'success', text: MESSAGES.SUCCESS.MEMBER_ADDED })

      onSuccess()
      return true
    } catch (error) {
      console.error('Error adding team member:', error)
      setMessage({ type: 'error', text: MESSAGES.ERROR.ADD_FAILED })
      return false
    } finally {
      setLoading(false)
    }
  }

  return { addTeamMember, loading, message, setMessage }
}

// Hook for updating an existing team member
export const useUpdateTeamMember = (onSuccess: () => void) => {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<MessageType>(null)

  const updateMember = async (
    memberId: number,
    formData: any,
    originalMember: TeamMember
  ): Promise<boolean> => {
    setMessage(null)

    const validationError = validateTeamMemberForm(
      formData.firstName,
      formData.email,
      formData.teamOfWork
    )

    if (validationError) {
      setMessage({ type: 'error', text: validationError })
      return false
    }

    setLoading(true)

    try {
      const updatedData = {
        firstName: formData.firstName.trim(),
        email: formData.email.trim(),
        teamOfWork: formData.teamOfWork.trim(),
        currentTask: formData.currentTask.trim(),
        hoursToday: formData.hoursToday,
        workload: formData.workload,
        status: formData.status,
        dateAdded: originalMember.dateAdded,
        lastSeen: originalMember.lastSeen,
        avatar: originalMember.avatar
      }

      await updateTeamMember(memberId, updatedData)
      setMessage({ type: 'success', text: MESSAGES.SUCCESS.MEMBER_UPDATED })

      onSuccess()
      return true
    } catch (error) {
      console.error('Error updating team member:', error)
      setMessage({ type: 'error', text: MESSAGES.ERROR.UPDATE_FAILED })
      return false
    } finally {
      setLoading(false)
    }
  }

  return { updateMember, loading, message, setMessage }
}

// Hook for deleting a team member
export const useDeleteTeamMember = (onSuccess: () => void) => {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<MessageType>(null)

  const deleteMember = async (memberId: number): Promise<boolean> => {
    setMessage(null)
    setLoading(true)

    try {
      await deleteTeamMember(memberId)
      setMessage({ type: 'success', text: MESSAGES.SUCCESS.MEMBER_DELETED })

      onSuccess()
      return true
    } catch (error) {
      console.error('Error deleting team member:', error)
      setMessage({ type: 'error', text: MESSAGES.ERROR.DELETE_FAILED })
      return false
    } finally {
      setLoading(false)
    }
  }

  return { deleteMember, loading, message, setMessage }
}
