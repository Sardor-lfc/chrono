import React from 'react'
import { Loader2 } from 'lucide-react'
import ClientStats from './ClientStats'
import ClientCard from './ClientCard'
import AddClientForm from './AddClientForm'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ActiveClientsTabProps {
  clients: any[]
  loading: boolean
  error: string | null
  activeClients: any[]
  activeCount: number
  clientProjects: any[]
  availableTeams: any[]
  onAddClient: (clientData: any) => void
  onEdit: (client: any) => void
  onDelete: (clientId: string) => void
  onToggleStatus: (client: any) => void
  getProjectNames: (projectIds: string[]) => string
  getTeamName: (teamId: string) => string
  formatDate: (dateString: string) => string
  getStatusBadgeVariant: (status: any) => any
}

const ActiveClientsTab: React.FC<ActiveClientsTabProps> = ({
  clients,
  loading,
  error,
  activeClients,
  activeCount,
  clientProjects,
  availableTeams,
  onAddClient,
  onEdit,
  onDelete,
  onToggleStatus,
  getProjectNames,
  getTeamName,
  formatDate,
  getStatusBadgeVariant
}) => {
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>
            {t.clientPortal.activeClients.title}
          </h2>
          <p className="text-sm sm:text-base mt-1" style={{ color: subtextColor }}>
            {t.clientPortal.activeClients.subtitle}
          </p>
        </div>
        <AddClientForm
          onAddClient={onAddClient}
          projects={clientProjects}
          teams={availableTeams}
        />
      </div>

      {/* Statistics Cards */}
      <ClientStats clients={clients} />

      {/* Error Display */}
      {error && (
        <div
          className="px-4 py-3 rounded-lg"
          style={{
            backgroundColor: getBorderColor(themeColors.accent, '10'),
            border: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
            color: themeColors.accent
          }}
        >
          <p>{error}</p>
        </div>
      )}

      {/* Active Clients List */}
      <div
        className="rounded-lg shadow-sm overflow-hidden"
        style={{
          backgroundColor: themeColors.background,
          border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
        }}
      >
        <div
          className="px-3 py-3 sm:px-6 sm:py-4"
          style={{
            borderBottom: `1px solid ${getBorderColor(themeColors.accent, '30')}`
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold" style={{ color: textColor }}>
              {t.clientPortal.activeClients.listTitle} ({activeCount})
            </h3>
            {loading && (
              <div className="flex items-center text-sm" style={{ color: subtextColor }}>
                <Loader2
                  className="h-4 w-4 animate-spin mr-2"
                  style={{ color: themeColors.primary }}
                />
                {t.clientPortal.loading.general}
              </div>
            )}
          </div>
        </div>

        <div style={{ borderColor: getBorderColor(themeColors.accent, '30') }}>
          {activeClients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
              getProjectNames={getProjectNames}
              getTeamName={getTeamName}
              formatDate={formatDate}
              getStatusBadgeVariant={getStatusBadgeVariant}
            />
          ))}
        </div>

        {activeClients.length === 0 && !loading && (
          <div className="px-6 py-12 text-center">
            <div style={{ color: subtextColor }}>
              {t.clientPortal.activeClients.noClients}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ActiveClientsTab 