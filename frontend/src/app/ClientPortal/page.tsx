"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  FolderKanban, 
  Clock, 
  Target, 
  DollarSign, 
  UserCheck, 
  Archive 
} from 'lucide-react'

// Import components
import PortalHeader from './components/PortalHeader'
import ProjectsTab from './components/ProjectsTab'
import TimesheetsTab from './components/TimesheetsTab'
import MilestonesTab from './components/MilestonesTab'
import InvoicesTab from './components/InvoicesTab'
import ActiveClientsTab from './components/ActiveClientsTab'
import ArchivedClientsTab from './components/ArchivedClientsTab'
import CommentSystemModal from './components/CommentSystemModal'
import MessagesModal from './components/MessagesModal'
import EditClientForm from './components/EditClientForm'
import ConfirmationDialog from './components/ConfirmationDialog'
import SuccessModal from '@/components/calendar/SuccessModal'

// Import hook and data
import { useClientPortal } from './hooks/useClientPortal'
import { projects, timesheets, invoices } from './data/mockData'
import { TabType } from './types'

const ClientPortalPage = () => {
  const {
    // State
    activeTab,
    setActiveTab,
    showCommentSystem,
    commentContext,
    showMessagesModal,
    clients,
    loading,
    error,
    activeClients,
    archivedClients,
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
    
    // Helper functions
    getTeamNameHelper,
    getProjectNamesHelper,
    formatDateHelper,
    getStatusBadgeVariantHelper,
    
    // Modal functions
    hideSuccess,
    hideConfirm,
    openEditDialog,
    closeEditDialog
  } = useClientPortal()

  // Type-safe wrapper for tab change
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabType)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <PortalHeader onOpenMessages={handleOpenMessages} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-full">
            <TabsTrigger value="projects" className="gap-2">
              <FolderKanban className="h-4 w-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="timesheets" className="gap-2">
              <Clock className="h-4 w-4" />
              Timesheets
            </TabsTrigger>
            <TabsTrigger value="milestones" className="gap-2">
              <Target className="h-4 w-4" />
              Milestones
            </TabsTrigger>
            <TabsTrigger value="invoices" className="gap-2">
              <DollarSign className="h-4 w-4" />
              Invoices
            </TabsTrigger>
            <TabsTrigger value="client-active" className="gap-2">
              <UserCheck className="h-4 w-4" />
              Active Clients
            </TabsTrigger>
            <TabsTrigger value="client-archived" className="gap-2">
              <Archive className="h-4 w-4" />
              Archived Clients
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <ProjectsTab 
              projects={projects} 
              onOpenCommentSystem={handleOpenCommentSystem}
            />
          </TabsContent>

          <TabsContent value="timesheets">
            <TimesheetsTab 
              timesheets={timesheets} 
              onOpenCommentSystem={handleOpenCommentSystem}
            />
          </TabsContent>

          <TabsContent value="milestones">
            <MilestonesTab projects={projects} />
          </TabsContent>

          <TabsContent value="invoices">
            <InvoicesTab 
              invoices={invoices} 
              onOpenCommentSystem={handleOpenCommentSystem}
            />
          </TabsContent>

          <TabsContent value="client-active">
            <ActiveClientsTab
              clients={clients}
              loading={loading}
              error={error}
              activeClients={activeClients}
              activeCount={activeCount}
              clientProjects={clientProjects}
              availableTeams={availableTeams}
              onAddClient={handleAddClient}
              onEdit={openEditDialog}
              onDelete={handleDeleteClient}
              onToggleStatus={handleToggleStatus}
              getProjectNames={getProjectNamesHelper}
              getTeamName={getTeamNameHelper}
              formatDate={formatDateHelper}
              getStatusBadgeVariant={getStatusBadgeVariantHelper}
            />
          </TabsContent>

          <TabsContent value="client-archived">
            <ArchivedClientsTab
              clients={clients}
              loading={loading}
              error={error}
              archivedClients={archivedClients}
              archivedCount={archivedCount}
              onEdit={openEditDialog}
              onDelete={handleDeleteClient}
              onToggleStatus={handleToggleStatus}
              getProjectNames={getProjectNamesHelper}
              getTeamName={getTeamNameHelper}
              formatDate={formatDateHelper}
              getStatusBadgeVariant={getStatusBadgeVariantHelper}
            />
          </TabsContent>
        </Tabs>

        {/* Edit Client Dialog */}
        <EditClientForm
          isOpen={showEditDialog}
          onClose={closeEditDialog}
          onSubmit={handleUpdateClient}
          formData={editFormData}
          onFormDataChange={setEditFormData}
          projects={clientProjects}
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

      {/* Comment System Modal */}
      <CommentSystemModal
        isOpen={showCommentSystem}
        onClose={handleCloseCommentSystem}
        commentContext={commentContext}
      />

      {/* Messages Modal */}
      <MessagesModal
        isOpen={showMessagesModal}
        onClose={handleCloseMessages}
      />
    </div>
  )
}

export default ClientPortalPage 