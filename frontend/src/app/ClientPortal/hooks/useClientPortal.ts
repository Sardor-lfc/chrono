import { useState } from 'react'
import { TabType, CommentContext } from '../types'

// Import client management hooks
import { useClients } from './useClients'
import { useClientFilters } from './useClientFilters'
import { useProjects } from './useProjects'
import { useModals } from './useModals'

// Import client management utilities
import { getTeamName, getProjectNames, formatDate, getStatusBadgeVariant } from '../utils/clientHelpers'
import { createSuccessData, createDeleteSuccessData, createStatusSuccessData, handleProjectSelect } from '../utils/clientActions'

export const useClientPortal = () => {
  const [activeTab, setActiveTab] = useState<TabType>('projects')
  
  // Comment System and Messages state
  const [showCommentSystem, setShowCommentSystem] = useState(false)
  const [commentContext, setCommentContext] = useState<CommentContext | null>(null)
  const [showMessagesModal, setShowMessagesModal] = useState(false)

  // Client management hooks
  const { clients, loading, error, addClient, editClient, removeClient, toggleClientStatus } = useClients()
  const { 
    activeTab: clientActiveTab, setActiveTab: setClientActiveTab, 
    activeClients, archivedClients, filteredClients,
    activeCount, archivedCount 
  } = useClientFilters(clients)
  const { projects: clientProjects } = useProjects()
  const { 
    successModal, showSuccess, hideSuccess,
    confirmDialog, showConfirm, hideConfirm,
    showEditDialog, editFormData, setEditFormData,
    openEditDialog, closeEditDialog
  } = useModals()

  // Empty teams array (can be populated later)
  const availableTeams: any[] = []

  // Helper functions for client management
  const getTeamNameHelper = (teamId: string) => getTeamName(teamId, availableTeams)
  const getProjectNamesHelper = (projectIds: string[]) => getProjectNames(projectIds, clientProjects)
  const formatDateHelper = (dateString: string) => formatDate(dateString)
  const getStatusBadgeVariantHelper = (status: any) => getStatusBadgeVariant(status)

  // Client management event handlers
  const handleAddClient = async (clientData: any) => {
    try {
      const newClient = await addClient(clientData)
      showSuccess('Client Added Successfully', createSuccessData(newClient))
    } catch (err) {
      // Error is handled in the hook
    }
  }

  const handleUpdateClient = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!showEditDialog) return
    
    try {
      const updatedClient = await editClient(clients.find(c => c.name === editFormData.name)?.id || '', editFormData)
      closeEditDialog()
      showSuccess('Client Updated Successfully', createSuccessData(updatedClient))
    } catch (err) {
      // Error is handled in the hook
    }
  }

  const handleDeleteClient = (clientId: string) => {
    const client = clients.find(c => c.id === clientId)
    if (!client) return
    
    showConfirm(
      'Delete Client',
      'Are you sure you want to delete this client? This action cannot be undone.',
      client.name,
      () => confirmDeleteClient(clientId, client)
    )
  }

  const confirmDeleteClient = async (clientId: string, client: any) => {
    try {
      await removeClient(clientId)
      hideConfirm()
      showSuccess('Client Deleted Successfully', createDeleteSuccessData(client))
    } catch (err) {
      // Error is handled in the hook
    }
  }

  const handleToggleStatus = async (client: any) => {
    try {
      const updatedClient = await toggleClientStatus(client)
      const newStatus = client.status === 'active' ? 'archived' : 'active'
      
      // Switch to the appropriate tab after status change
      if (newStatus === 'archived') {
        setClientActiveTab('archived')
        setActiveTab('client-archived')
      } else {
        setClientActiveTab('active')
        setActiveTab('client-active')
      }
      
      showSuccess(
        `Client ${newStatus === 'active' ? 'Restored' : 'Archived'} Successfully`,
        createStatusSuccessData(client, newStatus)
      )
    } catch (err) {
      // Error is handled in the hook
    }
  }

  const handleProjectSelectWrapper = (projectId: string) => {
    handleProjectSelect(projectId, editFormData.projects, setEditFormData)
  }

  // Comment System and Messages handlers
  const handleOpenCommentSystem = (type: 'timesheet' | 'invoice' | 'project', id: string) => {
    setCommentContext({ type, id })
    setShowCommentSystem(true)
  }

  const handleCloseCommentSystem = () => {
    setShowCommentSystem(false)
    setCommentContext(null)
  }

  const handleOpenMessages = () => {
    setShowMessagesModal(true)
  }

  const handleCloseMessages = () => {
    setShowMessagesModal(false)
  }

  // Filter clients based on current tab
  const getFilteredClientsForTab = () => {
    if (activeTab === 'client-active') {
      return activeClients
    } else if (activeTab === 'client-archived') {
      return archivedClients
    }
    return []
  }

  return {
    // State
    activeTab,
    setActiveTab,
    showCommentSystem,
    commentContext,
    showMessagesModal,
    clients,
    loading,
    error,
    clientActiveTab,
    setClientActiveTab,
    activeClients,
    archivedClients,
    filteredClients,
    activeCount,
    archivedCount,
    clientProjects,
    availableTeams,
    successModal,
    confirmDialog,
    showEditDialog,
    editFormData,
    setEditFormData,
    
    // Handlers
    handleAddClient,
    handleUpdateClient,
    handleDeleteClient,
    handleToggleStatus,
    handleProjectSelectWrapper,
    handleOpenCommentSystem,
    handleCloseCommentSystem,
    handleOpenMessages,
    handleCloseMessages,
    getFilteredClientsForTab,
    
    // Helper functions
    getTeamNameHelper,
    getProjectNamesHelper,
    formatDateHelper,
    getStatusBadgeVariantHelper,
    
    // Modal functions
    showSuccess,
    hideSuccess,
    showConfirm,
    hideConfirm,
    openEditDialog,
    closeEditDialog
  }
} 