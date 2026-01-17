import React from 'react'
import { Loader2 } from 'lucide-react'
import ClientStats from './ClientStats'
import ClientCard from './ClientCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ArchivedClientsTabProps {
  clients: any[]
  loading: boolean
  error: string | null
  archivedClients: any[]
  archivedCount: number
  onEdit: (client: any) => void
  onDelete: (clientId: string) => void
  onToggleStatus: (client: any) => void
  getProjectNames: (projectIds: string[]) => string
  getTeamName: (teamId: string) => string
  formatDate: (dateString: string) => string
  getStatusBadgeVariant: (status: any) => any
}

const ArchivedClientsTab: React.FC<ArchivedClientsTabProps> = ({
  clients,
  loading,
  error,
  archivedClients,
  archivedCount,
  onEdit,
  onDelete,
  onToggleStatus,
  getProjectNames,
  getTeamName,
  formatDate,
  getStatusBadgeVariant
}) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t.clientPortal.archivedClients.title}</h2>
          <p className="text-gray-600 mt-1">{t.clientPortal.archivedClients.subtitle}</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <ClientStats clients={clients} />

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p>{error}</p>
        </div>
      )}

      {/* Archived Clients List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              {t.clientPortal.archivedClients.listTitle} ({archivedCount})
            </h3>
            {loading && (
              <div className="flex items-center text-sm text-gray-500">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                {t.clientPortal.loading.general}
              </div>
            )}
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {archivedClients.map((client) => (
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
        
        {archivedClients.length === 0 && !loading && (
          <div className="px-6 py-12 text-center">
            <div className="text-gray-500">
              {t.clientPortal.archivedClients.noClients}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ArchivedClientsTab 