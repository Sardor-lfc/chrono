"use client"

import React from 'react'
import { Loader2 } from 'lucide-react'

// Import components
import ClientStats from './components/ClientStats'
import ClientCard from './components/ClientCard'
import ClientTabs from './components/ClientTabs'
import AddClientForm from './components/AddClientForm'
import EditClientForm from './components/EditClientForm'
import ConfirmationDialog from './components/ConfirmationDialog'
import SuccessModal from '@/pages/HomeCalendar/components/SuccessModal'

// Import hooks
import { useClients } from './hooks/useClients'
import { useClientFilters } from './hooks/useClientFilters'
import { useProjects } from './hooks/useProjects'
import { useModals } from './hooks/useModals'

// Import utilities
import { getTeamName, getProjectNames, formatDate, getStatusBadgeVariant } from './utils/clientHelpers'
import { createSuccessData, createDeleteSuccessData, createStatusSuccessData, handleProjectSelect } from './utils/clientActions'

// Import types
import { Team } from '@/types/Client'

export default function Clients() {
  // Custom hooks for state management
  const { clients, loading, error, addClient, editClient, removeClient, toggleClientStatus } = useClients()
  const { 
    activeTab, setActiveTab, 
    activeClients, archivedClients, filteredClients,
    activeCount, archivedCount 
  } = useClientFilters(clients)
  const { projects } = useProjects()
  const { 
    successModal, showSuccess, hideSuccess,
    confirmDialog, showConfirm, hideConfirm,
    showEditDialog, editFormData, setEditFormData,
    openEditDialog, closeEditDialog
  } = useModals()

  // Empty teams array (can be populated later)
  const availableTeams: Team[] = []

  // Helper functions
  const getTeamNameHelper = (teamId: string) => getTeamName(teamId, availableTeams)
  const getProjectNamesHelper = (projectIds: string[]) => getProjectNames(projectIds, projects)
  const formatDateHelper = (dateString: string) => formatDate(dateString)
  const getStatusBadgeVariantHelper = (status: any) => getStatusBadgeVariant(status)

  // Event handlers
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
        setActiveTab('archived')
      } else {
        setActiveTab('active')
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Client Management</h1>
            <p className="text-gray-600 mt-1">Manage your clients and track their projects</p>
          </div>
          <AddClientForm
            onAddClient={handleAddClient}
            projects={projects}
            teams={availableTeams}
          />
        </div>

        {/* Statistics Cards */}
        <ClientStats clients={clients} />

        {/* Client Tabs */}
        <ClientTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          activeCount={activeCount}
          archivedCount={archivedCount}
        />

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p>{error}</p>
          </div>
        )}

        {/* Clients List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {activeTab === 'active' ? 'Active' : 'Archived'} Clients
              </h2>
              {loading && (
                <div className="flex items-center text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Loading...
                </div>
              )}
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onEdit={openEditDialog}
                onDelete={handleDeleteClient}
                onToggleStatus={handleToggleStatus}
                getProjectNames={getProjectNamesHelper}
                getTeamName={getTeamNameHelper}
                formatDate={formatDateHelper}
                getStatusBadgeVariant={getStatusBadgeVariantHelper}
              />
            ))}
          </div>
          
          {filteredClients.length === 0 && !loading && (
            <div className="px-6 py-12 text-center">
              <div className="text-gray-500">
                {`No ${activeTab} clients found. ${activeTab === 'active' ? 'Add your first client to get started.' : 'All clients are currently active.'}`}
              </div>
            </div>
          )}
        </div>

        {/* Edit Client Dialog */}
        <EditClientForm
          isOpen={showEditDialog}
          onClose={closeEditDialog}
          onSubmit={handleUpdateClient}
          formData={editFormData}
          onFormDataChange={setEditFormData}
          projects={projects}
          teams={availableTeams}
          onProjectSelect={handleProjectSelectWrapper}
        />

        {/* Success Modal */}
        <SuccessModal
          isOpen={successModal.isOpen}
          onClose={hideSuccess}
          title={successModal.title}
          data={successModal.data}
        />

        {/* Confirmation Dialog */}
        <ConfirmationDialog
          isOpen={confirmDialog.isOpen}
          onClose={hideConfirm}
          onConfirm={confirmDialog.onConfirm}
          title={confirmDialog.title}
          message={confirmDialog.message}
          clientName={confirmDialog.clientName}
        />
      </div>
    </div>
  )
}