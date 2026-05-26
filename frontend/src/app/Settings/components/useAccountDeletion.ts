import { useState, useRef, useEffect } from 'react'
import { signOut } from 'next-auth/react'
import { deleteAccount } from '@/lib/api/auth/authApi'

// account deletion runs on a 30s countdown that the user can still cancel
export function useAccountDeletion() {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCountdown, setShowCountdown] = useState(false)
  const [countdown, setCountdown] = useState(30)
  const [deletionCancelled, setDeletionCancelled] = useState(false)
  const countdownRef = useRef<NodeJS.Timeout | null>(null)

  const performAccountDeletion = async () => {
    try {
      setIsDeleting(true)
      setDeleteError(null)

      const result = await deleteAccount()

      if (result.success) {
        setShowCountdown(false)
        await signOut({ callbackUrl: '/login' })
      } else {
        setDeleteError(result.message)
        setShowCountdown(false)
      }
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete account')
      setShowCountdown(false)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleDeleteAccount = () => {
    if (countdownRef.current) clearInterval(countdownRef.current)

    setIsDeleteDialogOpen(false)
    setDeletionCancelled(false)
    setDeleteError(null)
    setShowCountdown(true)
    setCountdown(30)

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!)
          countdownRef.current = null
          performAccountDeletion()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const stopDeletion = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current)
      countdownRef.current = null
    }
    setShowCountdown(false)
    setCountdown(30)
    setDeletionCancelled(true)
  }

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current)
    }
  }, [])

  return {
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    deleteError,
    setDeleteError,
    isDeleting,
    showCountdown,
    countdown,
    deletionCancelled,
    setDeletionCancelled,
    handleDeleteAccount,
    stopDeletion
  }
}
