import React, { useState } from 'react'
import { getSession, signOut } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { 
  Key, 
  AlertTriangle,
  Monitor,
  Eye,
  EyeOff,
  Loader2
} from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import ChangePasswordDialog from './ChangePasswordDialog'

interface PasswordSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const PasswordSection: React.FC<PasswordSectionProps> = ({ securitySettings, onUpdate }) => {
  const [showChangePasswordDialog, setShowChangePasswordDialog] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="h-5 w-5" />
          Password & Security Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Login Alerts</p>
                  <p className="text-sm text-gray-600">Get notified of new logins</p>
                </div>
              </div>
              <Switch
                checked={securitySettings.loginAlerts}
                onCheckedChange={(enabled) => onUpdate({ loginAlerts: enabled })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Monitor className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">Trust This Device</p>
                  <p className="text-sm text-gray-600">Skip 2FA on this device</p>
                </div>
              </div>
              <Switch
                checked={securitySettings.deviceTrust}
                onCheckedChange={(enabled) => onUpdate({ deviceTrust: enabled })}
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Key className="h-4 w-4 text-gray-600" />
                <span className="font-medium">Password</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Last changed: {formatDate(securitySettings.passwordLastChanged)}
              </p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowChangePasswordDialog(true)}
              >
                Change Password
              </Button>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Change Password Dialog */}
      <ChangePasswordDialog 
        open={showChangePasswordDialog}
        onOpenChange={setShowChangePasswordDialog}
        onPasswordChanged={(iso) => onUpdate({ passwordLastChanged: iso })}
      />
    </Card>
  )
}

export default PasswordSection 