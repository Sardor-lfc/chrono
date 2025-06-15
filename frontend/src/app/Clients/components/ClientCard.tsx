"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Users, 
  Calendar,
  Edit,
  Trash2,
  Archive,
  ArchiveRestore
} from 'lucide-react'
import { Client, ClientStatus } from '@/types/Client'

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

export default function ClientCard({
  client,
  onEdit,
  onDelete,
  onToggleStatus,
  getProjectNames,
  getTeamName,
  formatDate,
  getStatusBadgeVariant
}: ClientCardProps) {
  return (
    <div className="px-6 py-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        {/* Client Avatar and Basic Info */}
        <div className="flex items-center space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
              {client.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
              <Badge variant={getStatusBadgeVariant(client.status)}>
                {client.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Projects: {getProjectNames(client.projects)}
            </p>
          </div>
        </div>
        
        {/* Client Details and Actions */}
        <div className="flex items-center space-x-8">
          {/* Team Information */}
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-600">
              <Users className="h-4 w-4 mr-1" />
              {getTeamName(client.team)}
            </div>
          </div>
          
          {/* Last Activity */}
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-1" />
              {formatDate(client.lastActivity)}
            </div>
          </div>
          
          {/* Hours Progress */}
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">
              {client.timeSpent}h / {client.hours}h
            </div>
            <div className="text-sm text-gray-500">
              {Math.round((client.timeSpent / client.hours) * 100)}% used
            </div>
          </div>
          
          {/* Billing Information */}
          <div className="text-right">
            <div className="text-lg font-semibold text-green-600">
              ${client.billableAmount.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">
              ${client.hourlyRate}/hr
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(client)}
              className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
              title="Edit client"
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
              title={client.status === 'active' ? 'Archive client' : 'Restore client'}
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
              title="Delete client"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 