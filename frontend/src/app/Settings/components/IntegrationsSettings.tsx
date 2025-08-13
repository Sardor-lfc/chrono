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
import { signIn } from 'next-auth/react'
import { useSession } from 'next-auth/react'
import { useSearchParams } from 'next/navigation'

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
  const [isCalendarDialogOpen, setIsCalendarDialogOpen] = useState(false)
  const [calendarEvents, setCalendarEvents] = useState<any[]>([])
  const [isLoadingEvents, setIsLoadingEvents] = useState(false)
  const [eventsError, setEventsError] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const [hasTriedCalendarPreview, setHasTriedCalendarPreview] = useState(false)
  const { data: session } = useSession()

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

  const fetchGoogleCalendarEvents = useCallback(async (options?: { allowSignIn?: boolean }) => {
    const allowSignIn = options?.allowSignIn !== false
    setIsLoadingEvents(true)
    setEventsError(null)
    try {
      console.log('[settings] fetching google-calendar. session.googleAccessToken?', !!(session as any)?.googleAccessToken)
      const token = (session as any)?.googleAccessToken || ''
      const res = await fetch('/api/google-calendar', {
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
          'x-google-access-token': token,
        }
      })
      console.log('[settings] /api/google-calendar response', res.status)
      if (!res.ok) {
        if (res.status === 401) {
          console.warn('[settings] 401 from calendar. missing/invalid google token')
          return { success: false }
        }
        throw new Error('Failed to load Google Calendar events.')
      }
      const data = await res.json()
      console.log('Google Calendar events (first 20):', data)
      setCalendarEvents(Array.isArray(data) ? data : [])
      return { success: true }
    } catch (e: any) {
      console.error('Failed to load Google Calendar events:', e)
      setEventsError(e?.message || 'Failed to load Google Calendar events.')
      return { success: false }
    } finally {
      setIsLoadingEvents(false)
    }
  }, [session])

  useEffect(() => {
    const show = searchParams?.get('showGoogleCalendar') === '1'
    const googleLinked = searchParams?.get('googleLinked') === '1'
    
    if (show || googleLinked) {
      setIsCalendarDialogOpen(true)
      // fire and forget; signIn will redirect if needed
      fetchGoogleCalendarEvents()
    }
  }, [searchParams, fetchGoogleCalendarEvents])

  // Silent preview fetch when Google Calendar is already connected
  useEffect(() => {
    const googleConnected = integrations?.some(i => i.id === 'google-calendar' && i.connected)
    if (googleConnected && !hasTriedCalendarPreview) {
      setHasTriedCalendarPreview(true)
      fetchGoogleCalendarEvents({ allowSignIn: false })
    }
  }, [integrations, hasTriedCalendarPreview, fetchGoogleCalendarEvents])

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
        
        {/* Inline Google Calendar preview under the title */}
        {integration.id === 'google-calendar' && (
          <div className="mt-3 mb-4 border rounded-md p-3 bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium">Upcoming events</div>
              <Button variant="ghost" size="sm" className="h-7 px-2" onClick={() => fetchGoogleCalendarEvents()}>
                Refresh
              </Button>
            </div>
            {isLoadingEvents && (
              <div className="text-xs text-gray-600">Loading events...</div>
            )}
            {eventsError && (
              <div className="text-xs text-red-600">{eventsError}</div>
            )}
            {!isLoadingEvents && !eventsError && calendarEvents.length === 0 && (
              <div className="text-xs text-gray-600">No events found in the last/next 30 days.</div>
            )}
            {!isLoadingEvents && !eventsError && calendarEvents.length > 0 && (
              <ul className="space-y-2">
                {calendarEvents.slice(0, 3).map((event: any) => (
                  <li key={event.id} className="text-xs">
                    <div className="font-medium text-gray-800">{event.summary || 'Untitled event'}</div>
                    <div className="text-gray-600 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>
                        {event.start?.dateTime || event.start?.date}
                        {event.end ? ` - ${event.end?.dateTime || event.end?.date}` : ''}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="h-3 w-3" />
            <span>Last sync: {formatLastSync(integration.lastSync)}</span>
          </div>
          
          <Button
            variant={integration.connected ? "outline" : "default"}
            size="sm"
            onClick={async () => {
              if (integration.connected) {
                onDisconnect(integration.id)
                return
              }
              // Open Google Calendar popup and fetch events
              if (integration.id === 'google-calendar') {
                setIsCalendarDialogOpen(true)
                const result = await fetchGoogleCalendarEvents()
                if (result.success) {
                  onConnect(integration.id)
                } else {
                  // Open Google OAuth in popup to avoid losing session
                  const popup = window.open(
                    `/api/auth/signin/google`,
                    'google-oauth',
                    'width=500,height=600,scrollbars=yes,resizable=yes'
                  );
                  
                  // Listen for popup completion
                  const handleMessage = (event: MessageEvent<any>) => {
                    if (event.origin !== window.location.origin) return;
                    if (event.data.type === 'GOOGLE_OAUTH_SUCCESS') {
                      window.removeEventListener('message', handleMessage);
                      // Wait a moment then retry fetching events
                      setTimeout(() => {
                        fetchGoogleCalendarEvents().then(retryResult => {
                          if (retryResult.success) {
                            onConnect(integration.id);
                          }
                        });
                      }, 1000);
                    }
                  };
                  
                  window.addEventListener('message', handleMessage);
                  
                  // Fallback: check if popup closed without message
                  const checkClosed = setInterval(() => {
                    if (popup?.closed) {
                      clearInterval(checkClosed);
                      window.removeEventListener('message', handleMessage);
                      // Wait a moment then retry fetching events
                      setTimeout(() => {
                        fetchGoogleCalendarEvents().then(retryResult => {
                          if (retryResult.success) {
                            onConnect(integration.id);
                          }
                        });
                      }, 1000);
                    }
                  }, 1000);
                }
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

      <Dialog open={isCalendarDialogOpen} onOpenChange={setIsCalendarDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Google Calendar Events</DialogTitle>
            <DialogDescription>Showing upcoming events from your primary calendar.</DialogDescription>
          </DialogHeader>
          <div className="mt-2 max-h-[60vh] overflow-auto space-y-3">
            {isLoadingEvents && (
              <div className="text-sm text-gray-600">Loading events...</div>
            )}
            {eventsError && (
              <div className="text-sm text-red-600">{eventsError}</div>
            )}
            {!isLoadingEvents && !eventsError && calendarEvents.length === 0 && (
              <div className="text-sm text-gray-600">No upcoming events found.</div>
            )}
            {!isLoadingEvents && !eventsError && calendarEvents.length > 0 && (
              <ul className="space-y-2">
                {calendarEvents.map((event: any) => (
                  <li key={event.id} className="p-3 border rounded-md">
                    <div className="font-medium">{event.summary || 'Untitled event'}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3" />
                      <span>
                        {event.start?.dateTime || event.start?.date} 
                        {event.end ? ` - ${event.end?.dateTime || event.end?.date}` : ''}
                      </span>
                    </div>
                    {event.location && (
                      <div className="text-xs text-gray-600 mt-1">{event.location}</div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default IntegrationsSettings 