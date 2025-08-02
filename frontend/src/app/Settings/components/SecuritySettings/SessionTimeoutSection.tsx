import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Clock
} from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'

interface SessionTimeoutSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const SessionTimeoutSection: React.FC<SessionTimeoutSectionProps> = ({ securitySettings, onUpdate }) => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Session Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-gray-600" />
            <span className="font-medium">Session Timeout</span>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Auto-logout after {securitySettings.sessionTimeout} minutes of inactivity
          </p>
          <select
            value={securitySettings.sessionTimeout}
            onChange={(e) => onUpdate({ sessionTimeout: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={120}>2 hours</option>
            <option value={480}>8 hours</option>
          </select>
        </div>
      </CardContent>
    </Card>
  )
}

export default SessionTimeoutSection 