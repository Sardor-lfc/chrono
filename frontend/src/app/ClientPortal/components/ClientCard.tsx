"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Edit,
  Trash2,
  Archive,
  ArchiveRestore,
  Clock,
  DollarSign,
  Users,
  Calendar
} from 'lucide-react'
import { Client, ClientStatus } from '../types/Client'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import ShareLinkButton from './ShareLinkButton'

interface ClientCardProps {
  client: Client
  onEdit: (client: Client) => void
  onDelete: (clientId: string) => void
  onToggleStatus: (client: Client) => void
  getProjectNames: (projectIds: string[]) => string
  getTeamName: (teamId: string) => string
  formatDate: (dateString: string) => string
  getStatusBadgeVariant: (status: ClientStatus) => "default" | "secondary"
}

const ClientCard = React.memo(function ClientCard({
  client,
  onEdit,
  onDelete,
  onToggleStatus,
  getProjectNames,
  getTeamName,
  formatDate,
  getStatusBadgeVariant
}: ClientCardProps) {
  const { t } = useTranslation()
  const progressPercentage = client.hours > 0 ? Math.round(((client.timeSpent ?? 0) / client.hours) * 100) : 0
  
  return (
    <div className="px-3 py-3 sm:px-6 sm:py-4 hover:bg-gray-50 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start space-x-3 sm:space-x-4 flex-1 min-w-0">
          <Avatar className="h-10 w-10 sm:h-12 sm:w-12 mt-1 flex-shrink-0">
            <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold text-sm sm:text-base">
              {client.name ? client.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'NA'}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2 sm:space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{client.name || t.clientPortal.clientCard.unnamedClient}</h3>
              <Badge variant={getStatusBadgeVariant(client.status)}>
                {client.status}
              </Badge>
            </div>

            <div className="text-xs sm:text-sm text-gray-600 space-y-1 sm:space-y-0">
              <div>
                <span className="font-medium">{t.clientPortal.clientCard.projects}</span> {getProjectNames(client.projects)}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {client.hourlyRate > 0 && (
                  <span>
                    <span className="font-medium">{t.clientPortal.clientCard.rate}</span> ${client.hourlyRate}/hr
                  </span>
                )}
                {client.hours > 0 && (
                  <span>
                    <span className="font-medium">{t.clientPortal.clientCard.maxHours}</span> {client.hours}h
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{getTeamName(client.team)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{client.lastActivity ? formatDate(client.lastActivity) : '—'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:space-x-2 sm:ml-4 self-end sm:self-start">
          {client.status === 'active' && <ShareLinkButton clientName={client.name} />}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(client)}
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 h-8 w-8 sm:h-9 sm:w-9 p-0"
            title={t.clientPortal.clientCard.editClient}
          >
            <Edit className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleStatus(client)}
            className={`h-8 w-8 sm:h-9 sm:w-9 p-0 ${client.status === 'active'
              ? "text-orange-600 hover:text-orange-800 hover:bg-orange-50"
              : "text-green-600 hover:text-green-800 hover:bg-green-50"
            }`}
            title={client.status === 'active' ? t.clientPortal.clientCard.archiveClient : t.clientPortal.clientCard.restoreClient}
          >
            {client.status === 'active' ? (
              <Archive className="h-4 w-4" />
            ) : (
              <ArchiveRestore className="h-4 w-4" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => client.id != null && onDelete(String(client.id))}
            className="text-red-600 hover:text-red-800 hover:bg-red-50 h-8 w-8 sm:h-9 sm:w-9 p-0"
            title={t.clientPortal.clientCard.deleteClient}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
})

export default ClientCard 