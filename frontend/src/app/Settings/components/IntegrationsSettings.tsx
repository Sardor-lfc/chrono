"use client"
import React, { useCallback, useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Link, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Calendar,
  MessageSquare,
  Users,
  Briefcase
} from 'lucide-react'
import { Integration } from '../types'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from '@/components/ui/dialog'


interface IntegrationsSettingsProps {
  integrations: Integration[]
  onConnect: (integrationId: string) => void
  onDisconnect: (integrationId: string) => void
}

const IntegrationsSettings: React.FC<IntegrationsSettingsProps> = ({ 
  integrations, 
  onConnect, 
  onDisconnect 
}) => {


  const categories = {
    'calendar': { label: 'Calendar', icon: Calendar },
    'productivity': { label: 'Productivity', icon: Briefcase },
    'communication': { label: 'Communication', icon: MessageSquare },
    'project-management': { label: 'Project Management', icon: Users }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'error': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'error': return <AlertTriangle className="h-4 w-4" />
      default: return null
    }
  }

  const formatLastSync = (dateString?: string) => {
    if (!dateString) return 'Never'
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }



  const renderIntegrationCard = (integration: Integration) => (
    <Card key={integration.id} className="shadow-sm border hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              {integration.icon}
            </div>
            <div>
              <h3 className="font-semibold">{integration.name}</h3>
              <p className="text-sm text-gray-600">{integration.description}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {integration.status && (
              <Badge 
                variant="outline" 
                className={`${getStatusColor(integration.status)} border-0`}
              >
                <div className="flex items-center gap-1">
                  {getStatusIcon(integration.status)}
                  <span className="capitalize">{integration.status}</span>
                </div>
              </Badge>
            )}
          </div>
        </div>
        


        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="h-3 w-3" />
            <span>Last sync: {formatLastSync(integration.lastSync)}</span>
          </div>
          
          <Button
            variant={integration.connected ? "outline" : "default"}
            size="sm"
            onClick={() => {
              if (integration.connected) {
                onDisconnect(integration.id)
                return
              }
              onConnect(integration.id)
            }}
            className={integration.connected ? "text-red-600 hover:text-red-700" : ""}
          >
            {integration.connected ? 'Disconnect' : 'Connect'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="h-5 w-5" />
            Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              {Object.entries(categories).map(([key, category]) => (
                <TabsTrigger key={key} value={key} className="gap-2">
                  <category.icon className="h-4 w-4" />
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <TabsContent value="all" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrations.map(renderIntegrationCard)}
              </div>
            </TabsContent>
            
            {Object.entries(categories).map(([categoryKey, category]) => (
              <TabsContent key={categoryKey} value={categoryKey} className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrations
                    .filter(integration => integration.category === categoryKey)
                    .map(renderIntegrationCard)}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Connected Integrations Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-800">Active</span>
              </div>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {integrations.filter(i => i.status === 'active').length}
              </p>
            </div>
            
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <span className="font-semibold text-red-800">Error</span>
              </div>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {integrations.filter(i => i.status === 'error').length}
              </p>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-800">Available</span>
              </div>
              <p className="text-2xl font-bold text-gray-600 mt-2">
                {integrations.filter(i => !i.connected).length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>


    </div>
  )
}

export default IntegrationsSettings 