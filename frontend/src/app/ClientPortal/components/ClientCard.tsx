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
  const progressPercentage = client.hours > 0 ? Math.round((client.timeSpent / client.hours) * 100) : 0
  
  return (
    <div className="px-6 py-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        {/* Left side - Client info */}
        <div className="flex items-start space-x-4 flex-1">
          <Avatar className="h-12 w-12 mt-1">
            <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
              {client.name ? client.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'NA'}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-3">
            {/* Name and Status */}
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-900">{client.name || t.clientPortal.clientCard.unnamedClient}</h3>
              <Badge variant={getStatusBadgeVariant(client.status)}>
                {client.status}
              </Badge>
            </div>

            {/* Project Info */}
            <div className="text-sm text-gray-600">
              <span className="font-medium">{t.clientPortal.clientCard.projects}</span> {getProjectNames(client.projects)}
              {client.hourlyRate > 0 && (
                <>
                  <span className="mx-2">•</span>
                  <span className="font-medium">{t.clientPortal.clientCard.rate}</span> ${client.hourlyRate}/hr
                </>
              )}
              {client.hours > 0 && (
                <>
                  <span className="mx-2">•</span>
                  <span className="font-medium">{t.clientPortal.clientCard.maxHours}</span> {client.hours}h
                </>
              )}
            </div>

            {/* Team and Date */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{getTeamName(client.team)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(client.lastActivity)}</span>
              </div>
            </div>

     

        
          </div>
        </div>
        
        {/* Right side - Action Buttons */}
        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(client)}
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
            title={t.clientPortal.clientCard.editClient}
          >
            <Edit className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleStatus(client)}
            className={client.status === 'active'
              ? "text-orange-600 hover:text-orange-800 hover:bg-orange-50"
              : "text-green-600 hover:text-green-800 hover:bg-green-50"
            }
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
            onClick={() => onDelete(client.id)}
            className="text-red-600 hover:text-red-800 hover:bg-red-50"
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