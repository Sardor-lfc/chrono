import React from 'react'
import { Loader2 } from 'lucide-react'
import ClientStats from './ClientStats'
import ClientCard from './ClientCard'
import AddClientForm from './AddClientForm'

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
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Active Client Management</h2>
          <p className="text-gray-600 mt-1">Manage your active clients and track their projects</p>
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
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p>{error}</p>
        </div>
      )}

      {/* Active Clients List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Active Clients ({activeCount})
            </h3>
            {loading && (
              <div className="flex items-center text-sm text-gray-500">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Loading...
              </div>
            )}
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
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
            <div className="text-gray-500">
              No active clients found. Add your first client to get started.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ActiveClientsTab 