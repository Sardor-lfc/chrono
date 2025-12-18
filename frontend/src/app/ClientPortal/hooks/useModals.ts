import { useState } from 'react'
import { Client, CreateClientData } from '../types/Client'

interface SuccessModalState {
  isOpen: boolean
  title: string
  data: any
}

interface ConfirmDialogState {
  isOpen: boolean
  title: string
  message: string
  onConfirm: () => void
  clientName: string
}

export const useModals = () => {
  const [successModal, setSuccessModal] = useState<SuccessModalState>({
    isOpen: false,
    title: '',
    data: null,
  })

  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    clientName: ''
  })

  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [editFormData, setEditFormData] = useState<CreateClientData>({
    name: '',
    hours: 0,
    hourlyRate: 0,
    projects: [],
    team: ''
  })

  const showSuccess = (title: string, data: any) => {
    setSuccessModal({ isOpen: true, title, data })
  }

  const hideSuccess = () => {
    setSuccessModal(prev => ({ ...prev, isOpen: false }))
  }

  const showConfirm = (title: string, message: string, clientName: string, onConfirm: () => void) => {
    setConfirmDialog({ isOpen: true, title, message, clientName, onConfirm })
  }

  const hideConfirm = () => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }))
  }

  const openEditDialog = (client: Client) => {
    setEditingClient(client)
    setEditFormData({
      name: client.name,
      hours: client.hours,
      hourlyRate: client.hourlyRate,
      projects: client.projects,
      team: client.team
    })
    setShowEditDialog(true)
  }

  const closeEditDialog = () => {
    setShowEditDialog(false)
    setEditingClient(null)
  }

  return {
    successModal,
    showSuccess,
    hideSuccess,
    confirmDialog,
    showConfirm,
    hideConfirm,
    editingClient,
    showEditDialog,
    editFormData,
    setEditFormData,
    openEditDialog,
    closeEditDialog
  }
} 