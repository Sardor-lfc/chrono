"use client"

import React, { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  FolderKanban,
  Clock,
  Target,
  DollarSign,
  UserCheck,
  Archive
} from 'lucide-react'

import PortalHeader from './components/PortalHeader'
import ProjectsTab from './components/ProjectsTab'
import TimesheetsTab from './components/TimesheetsTab'
import MilestonesTab from './components/MilestonesTab'
import InvoicesTab from './components/InvoicesTab'
import ActiveClientsTab from './components/ActiveClientsTab'
import ArchivedClientsTab from './components/ArchivedClientsTab'
import CommentSystemModal from './components/CommentSystemModal'
import EditClientForm from './components/EditClientForm'
import ConfirmationDialog from './components/ConfirmationDialog'
import SuccessModal from '@/components/calendar/SuccessModal'

import { useClientPortal } from './hooks/useClientPortal'
import { invoices } from './data/mockData'
import { TabType } from './types'
import { useClientProjects } from './hooks/useProjects'
import { useTimesheets } from './hooks/useTimesheets'

const ClientPortalPage = () => {
  const searchParams = useSearchParams()
  const { projects, loading: projectsLoading, error: projectsError } = useClientProjects()
  const { timesheets, loading: timesheetsLoading, error: timesheetsError, createTimesheet } = useTimesheets()
  
  const {
    activeTab,
    setActiveTab,
    showCommentSystem,
    commentContext,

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
    handleAddClient,
    handleUpdateClient,
    handleDeleteClient,
    handleToggleStatus,
    handleProjectSelectWrapper,
    handleOpenCommentSystem,
    handleCloseCommentSystem,
    

    getTeamNameHelper,
    getProjectNamesHelper,
    formatDateHelper,
    getStatusBadgeVariantHelper,
    hideSuccess,
    hideConfirm,
    openEditDialog,
    closeEditDialog
  } = useClientPortal()

  const handleTabChange = (value: string) => {
    setActiveTab(value as TabType)
  }

  // Auto-open comment modal when navigating from notification
  useEffect(() => {
    const projectId = searchParams.get('projectId')
    const timesheetId = searchParams.get('timesheetId')
    const openComments = searchParams.get('openComments')

    if (openComments === 'true') {
      if (projectId && !projectsLoading) {
        // Switch to projects tab and open comment modal for project
        setActiveTab('projects')
        handleOpenCommentSystem('project', projectId)
      } else if (timesheetId && !timesheetsLoading) {
        // Switch to timesheets tab and open comment modal for timesheet
        setActiveTab('timesheets')
        handleOpenCommentSystem('timesheet', timesheetId)
      }
    }
  }, [searchParams, projectsLoading, timesheetsLoading, handleOpenCommentSystem, setActiveTab])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <PortalHeader />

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
            {projectsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600">Loading projects...</span>
              </div>
            ) : projectsError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Projects</h3>
                <p className="text-red-600">{projectsError}</p>
              </div>
            ) : (
              <ProjectsTab 
                projects={projects} 
                onOpenCommentSystem={handleOpenCommentSystem}
              />
            )}
          </TabsContent>

          <TabsContent value="timesheets">
            {timesheetsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600">Loading timesheets...</span>
              </div>
            ) : timesheetsError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Timesheets</h3>
                <p className="text-red-600">{timesheetsError}</p>
              </div>
            ) : (
              <TimesheetsTab
                timesheets={timesheets}
                onOpenCommentSystem={handleOpenCommentSystem}
                onCreateTimesheet={createTimesheet}
                projects={projects}
              />
            )}
          </TabsContent>

          <TabsContent value="milestones">
            {projectsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600">Loading milestones...</span>
              </div>
            ) : projectsError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Milestones</h3>
                <p className="text-red-600">{projectsError}</p>
              </div>
            ) : (
              <MilestonesTab projects={projects} />
            )}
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

        <SuccessModal
          isOpen={successModal.isOpen}
          onClose={hideSuccess}
          title={successModal.title}
          data={successModal.data}
        />

        <ConfirmationDialog
          isOpen={confirmDialog.isOpen}
          onClose={hideConfirm}
          onConfirm={confirmDialog.onConfirm}
          title={confirmDialog.title}
          message={confirmDialog.message}
          clientName={confirmDialog.clientName}
        />
      </div>

      <CommentSystemModal
        isOpen={showCommentSystem}
        onClose={handleCloseCommentSystem}
        commentContext={commentContext}
      />


    </div>
  )
}

export default ClientPortalPage 