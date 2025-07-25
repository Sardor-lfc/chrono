import React from 'react'
import { useState } from 'react'
import { getSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { 
  Shield, 
  Key, 
  Smartphone, 
  AlertTriangle,
  Monitor,
  Globe,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../types'
import QRCode from 'react-qr-code'

interface QRData {
  otpauthUrl: string;
  secret: string;
}

interface SecuritySettingsProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ securitySettings, onUpdate }) => {
  const [enabled, setEnabled] = useState(false);
  const [qrData, setQrData] = useState<QRData | null>(null);
  const [code, setCode] = useState("");

  const enable2FA = async () => {
    try {
      const session = await getSession();
      const res = await fetch("http://localhost:8080/api/2fa/setup", { 
        method: "POST",
        headers: {
          'Authorization': `Bearer ${session?.accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await res.json();
      setQrData(data); // contains otpauthUrl & secret
      setEnabled(true);
    } catch (error) {
      console.error('Error setting up 2FA:', error);
      alert('Error setting up 2FA. Please try again.');
    }
  };

  const verifyCode = async () => {
    try {
      const session = await getSession();
      const res = await fetch("http://localhost:8080/api/2fa/verify", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          'Authorization': `Bearer ${session?.accessToken}`
        },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        alert("2FA has been enabled!");
        // Hide QR section or update UI
      } else {
        alert("Invalid code. Please try again.");
      }
    } catch (error) {
      console.error('Error verifying 2FA code:', error);
      alert('Error verifying code. Please try again.');
    }
  };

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
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Smartphone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Add an extra layer of security</p>
                  </div>
                </div>
                <Switch
                  checked={enabled}
                  onCheckedChange={enable2FA}
                />
              </div>

              {enabled && qrData && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="font-medium mb-2">Setup Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600 mb-3">Scan this QR code:</p>
                  <div className="mb-3 p-4 bg-white border rounded flex justify-center">
                    <QRCode value={qrData.otpauthUrl} size={200} />
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Or enter this secret manually: 
                    <code className="ml-1 px-2 py-1 bg-gray-100 rounded text-xs">{qrData.secret}</code>
                  </p>

                  <div className="space-y-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Enter 6-digit code"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Button onClick={verifyCode} className="w-full">
                      Verify
                    </Button>
                  </div>
                </div>
              )}
              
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
                <Button variant="outline" size="sm">
                  Change Password
                </Button>
              </div>
              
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
            </div>
          </div>
        </CardContent>
      </Card>
      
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
    </div>
  )
}

export default SecuritySettings 