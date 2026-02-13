"use client"

import React, { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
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
import SuccessModal from '@/app/Home/components/SuccessModal'

import { useClientPortal } from './hooks/useClientPortal'
import { invoices } from './data/mockData'
import { TabType } from './types'
import { useClientProjects } from './hooks/useProjects'
import { useTimesheets } from './hooks/useTimesheets'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'

const ClientPortalContent = () => {
  const searchParams = useSearchParams()
  const { t } = useTranslation()
  const { themeColors } = useTheme()

  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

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
    <div
      className="min-h-screen"
      style={{ backgroundColor: themeColors.background }}
    >
      <PortalHeader />

      <div className="max-w-7xl mx-auto px-3 py-4 sm:px-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4 sm:space-y-6">
          {/* horizontal scroll on mobile, neat grid on desktop */}
          <TabsList
            className="!flex overflow-x-auto no-scrollbar md:!grid md:grid-cols-6 w-full gap-1 h-auto p-1.5"
            style={{
              backgroundColor: getBorderColor(themeColors.secondary, '10'),
              borderColor: getBorderColor(themeColors.accent, '30')
            }}
          >
            <TabsTrigger
              value="projects"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'projects' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'projects' ? themeColors.primary : 'transparent'
              }}
            >
              <FolderKanban className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.projects}</span>
              <span className="md:hidden">Projects</span>
            </TabsTrigger>
            <TabsTrigger
              value="timesheets"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'timesheets' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'timesheets' ? themeColors.primary : 'transparent'
              }}
            >
              <Clock className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.timesheets}</span>
              <span className="md:hidden">Time</span>
            </TabsTrigger>
            <TabsTrigger
              value="milestones"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'milestones' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'milestones' ? themeColors.primary : 'transparent'
              }}
            >
              <Target className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.milestones}</span>
              <span className="md:hidden">Goals</span>
            </TabsTrigger>
            <TabsTrigger
              value="invoices"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'invoices' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'invoices' ? themeColors.primary : 'transparent'
              }}
            >
              <DollarSign className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.invoices}</span>
              <span className="md:hidden">Bills</span>
            </TabsTrigger>
            <TabsTrigger
              value="client-active"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'client-active' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'client-active' ? themeColors.primary : 'transparent'
              }}
            >
              <UserCheck className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.activeClients}</span>
              <span className="md:hidden">Active</span>
            </TabsTrigger>
            <TabsTrigger
              value="client-archived"
              className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
              style={{
                color: activeTab === 'client-archived' ? getTextColor(themeColors.primary) : textColor,
                backgroundColor: activeTab === 'client-archived' ? themeColors.primary : 'transparent'
              }}
            >
              <Archive className="h-4 w-4" />
              <span className="hidden md:inline">{t.clientPortal.tabs.archivedClients}</span>
              <span className="md:hidden">Archive</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            {projectsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div
                  className="animate-spin rounded-full h-8 w-8 border-b-2"
                  style={{ borderColor: themeColors.primary }}
                ></div>
                <span className="ml-2" style={{ color: subtextColor }}>
                  {t.clientPortal.loading.projects}
                </span>
              </div>
            ) : projectsError ? (
              <div
                className="rounded-lg p-4"
                style={{
                  backgroundColor: getBorderColor(themeColors.accent, '10'),
                  border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
                }}
              >
                <h3
                  className="text-lg font-medium mb-2"
                  style={{ color: themeColors.accent }}
                >
                  {t.clientPortal.errors.loadingProjects}
                </h3>
                <p style={{ color: textColor }}>{projectsError}</p>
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
                <div
                  className="animate-spin rounded-full h-8 w-8 border-b-2"
                  style={{ borderColor: themeColors.primary }}
                ></div>
                <span className="ml-2" style={{ color: subtextColor }}>
                  {t.clientPortal.loading.timesheets}
                </span>
              </div>
            ) : timesheetsError ? (
              <div
                className="rounded-lg p-4"
                style={{
                  backgroundColor: getBorderColor(themeColors.accent, '10'),
                  border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
                }}
              >
                <h3
                  className="text-lg font-medium mb-2"
                  style={{ color: themeColors.accent }}
                >
                  {t.clientPortal.errors.loadingTimesheets}
                </h3>
                <p style={{ color: textColor }}>{timesheetsError}</p>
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
                <div
                  className="animate-spin rounded-full h-8 w-8 border-b-2"
                  style={{ borderColor: themeColors.primary }}
                ></div>
                <span className="ml-2" style={{ color: subtextColor }}>
                  {t.clientPortal.loading.milestones}
                </span>
              </div>
            ) : projectsError ? (
              <div
                className="rounded-lg p-4"
                style={{
                  backgroundColor: getBorderColor(themeColors.accent, '10'),
                  border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
                }}
              >
                <h3
                  className="text-lg font-medium mb-2"
                  style={{ color: themeColors.accent }}
                >
                  {t.clientPortal.errors.loadingMilestones}
                </h3>
                <p style={{ color: textColor }}>{projectsError}</p>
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