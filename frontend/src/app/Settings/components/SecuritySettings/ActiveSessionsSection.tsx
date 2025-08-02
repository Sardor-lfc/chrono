import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Monitor,
  Globe,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'

interface ActiveSessionsSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const ActiveSessionsSection: React.FC<ActiveSessionsSectionProps> = ({ securitySettings, onUpdate }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="h-5 w-5" />
          Active Sessions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {securitySettings.activeSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Monitor className="h-4 w-4 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{session.device}</p>
                    {session.isCurrent && (
                      <Badge variant="outline" className="text-xs">Current</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{session.browser}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {session.location}
                    </span>
                    <span>IP: {session.ipAddress}</span>
                    <span>Last active: {formatDate(session.lastActive)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {session.isCurrent ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <XCircle className="h-4 w-4 mr-1" />
                    Revoke
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t">
          <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
            <XCircle className="h-4 w-4 mr-2" />
            Revoke All Other Sessions
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default ActiveSessionsSection 