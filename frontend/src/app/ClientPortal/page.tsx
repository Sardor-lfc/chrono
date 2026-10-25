"use client"

import React, { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Tabs, TabsContent, TabsList } from '@/components/ui/tabs'
import {
  FolderKanban,
  Clock,
  Target,
  DollarSign,
  Receipt,
  UserCheck,
  Archive
} from 'lucide-react'

import PortalHeader from './components/PortalHeader'
import ProjectsTab from './components/ProjectsTab'
import TimesheetsTab from './components/TimesheetsTab'
import MilestonesTab from './components/MilestonesTab'
import InvoicesTab from './components/InvoicesTab'
import ExpensesTab from './components/ExpensesTab'
import ActiveClientsTab from './components/ActiveClientsTab'
import ArchivedClientsTab from './components/ArchivedClientsTab'
import CommentSystemModal from './components/CommentSystemModal'
import EditClientForm from './components/EditClientForm'
import ConfirmationDialog from './components/ConfirmationDialog'
import PortalTabTrigger from './components/PortalTabTrigger'
import TabState from './components/TabState'
import SuccessModal from '@/app/Home/components/SuccessModal'

import { useClientPortal } from './hooks/useClientPortal'
import { TabType } from './types'
import { useClientProjects } from './hooks/useProjects'
import { useTimesheets } from './hooks/useTimesheets'
import { useTheme } from '@/contexts/ThemeContext'
import { getBorderColor } from '@/app/Settings/utils/themeUtils'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { PageLayout } from '@/components/layout'

const ClientPortalContent = () => {
  const searchParams = useSearchParams()
  const { t } = useTranslation()
  const { themeColors } = useTheme()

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

  const portalTabs = [
    { value: 'projects', icon: FolderKanban, label: t.clientPortal.tabs.projects, shortLabel: 'Projects' },
    { value: 'timesheets', icon: Clock, label: t.clientPortal.tabs.timesheets, shortLabel: 'Time' },
    { value: 'milestones', icon: Target, label: t.clientPortal.tabs.milestones, shortLabel: 'Goals' },
    { value: 'invoices', icon: DollarSign, label: t.clientPortal.tabs.invoices, shortLabel: 'Bills' },
    { value: 'expenses', icon: Receipt, label: t.clientPortal.tabs.expenses, shortLabel: 'Costs' },
    { value: 'client-active', icon: UserCheck, label: t.clientPortal.tabs.activeClients, shortLabel: 'Active' },
    { value: 'client-archived', icon: Archive, label: t.clientPortal.tabs.archivedClients, shortLabel: 'Archive' },
  ]

  // Auto-open comment modal when navigating from notification
  useEffect(() => {
    if (!searchParams) return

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
    <PageLayout>
      <PortalHeader />
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4 sm:space-y-6">
          {/* horizontal scroll on mobile, neat grid on desktop */}
          <TabsList
            className="!flex overflow-x-auto no-scrollbar md:!grid md:grid-cols-7 w-full gap-1 h-auto p-1.5"
            style={{
              backgroundColor: getBorderColor(themeColors.secondary, '10'),
              borderColor: getBorderColor(themeColors.accent, '30')
            }}
          >
            {portalTabs.map(tab => (
              <PortalTabTrigger key={tab.value} {...tab} activeTab={activeTab} />
            ))}
          </TabsList>

          <TabsContent value="projects">
            <TabState
              loading={projectsLoading}
              error={projectsError}
              loadingText={t.clientPortal.loading.projects}
              errorTitle={t.clientPortal.errors.loadingProjects}
            >
              <ProjectsTab projects={projects} onOpenCommentSystem={handleOpenCommentSystem} />
            </TabState>
          </TabsContent>

          <TabsContent value="timesheets">
            <TabState
              loading={timesheetsLoading}
              error={timesheetsError}
              loadingText={t.clientPortal.loading.timesheets}
              errorTitle={t.clientPortal.errors.loadingTimesheets}
            >
              <TimesheetsTab
                timesheets={timesheets}
                onOpenCommentSystem={handleOpenCommentSystem}
                onCreateTimesheet={createTimesheet}
                projects={projects}
              />
            </TabState>
          </TabsContent>

          <TabsContent value="milestones">
            <TabState
              loading={projectsLoading}
              error={projectsError}
              loadingText={t.clientPortal.loading.milestones}
              errorTitle={t.clientPortal.errors.loadingMilestones}
            >
              <MilestonesTab projects={projects} />
            </TabState>
          </TabsContent>

          <TabsContent value="invoices">
            <InvoicesTab
              clients={clients.map(c => c.name).filter(Boolean)}
              onOpenCommentSystem={handleOpenCommentSystem}
            />
          </TabsContent>

          <TabsContent value="expenses">
            <ExpensesTab clients={clients.map(c => c.name).filter(Boolean)} />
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
      <CommentSystemModal
        isOpen={showCommentSystem}
        onClose={handleCloseCommentSystem}
        commentContext={commentContext}
      />
    </PageLayout>
  )
}

const ClientPortalPage = () => {
  const { data: session } = useSession()

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <ClientPortalContent />
      </Suspense>
    </TranslationProvider>
  )
}

export default ClientPortalPage