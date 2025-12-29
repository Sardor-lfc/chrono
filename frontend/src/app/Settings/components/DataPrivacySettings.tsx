import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Shield,
  Download,
  Trash2,
  Eye,
  BarChart3,
  Mail,
  HardDrive,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { DataPrivacySettings as DataPrivacySettingsType, BackupSettings } from '../types'
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface DataPrivacySettingsProps {
  dataPrivacySettings: DataPrivacySettingsType
  backupSettings: BackupSettings
  onUpdatePrivacy: (settings: Partial<DataPrivacySettingsType>) => void
  onUpdateBackup: (settings: Partial<BackupSettings>) => void
  onExportData: () => void
  onDeleteAccount: () => void
  themeColors: ThemeColors
}

const DataPrivacySettings: React.FC<DataPrivacySettingsProps> = ({
  dataPrivacySettings,
  backupSettings,
  onUpdatePrivacy,
  onUpdateBackup,
  onExportData,
  onDeleteAccount,
  themeColors
}) => {
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Never'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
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
            Data Privacy Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Usage Analytics</p>
                  <p className="text-sm text-gray-600">Help improve our service with usage data</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.analytics}
                onCheckedChange={(value) => onUpdatePrivacy({ analytics: value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium">Crash Reports</p>
                  <p className="text-sm text-gray-600">Send crash reports to help fix issues</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.crashReports}
                onCheckedChange={(value) => onUpdatePrivacy({ crashReports: value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Eye className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Usage Data Collection</p>
                  <p className="text-sm text-gray-600">Collect anonymous usage statistics</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.usageData}
                onCheckedChange={(value) => onUpdatePrivacy({ usageData: value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Mail className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">Marketing Emails</p>
                  <p className="text-sm text-gray-600">Receive product updates and offers</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.marketingEmails}
                onCheckedChange={(value) => onUpdatePrivacy({ marketingEmails: value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Trash2 className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium">Auto-Delete Data</p>
                  <p className="text-sm text-gray-600">Automatically delete old data after {dataPrivacySettings.dataRetention} days</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.autoDelete}
                onCheckedChange={(value) => onUpdatePrivacy({ autoDelete: value })}
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dataRetention">Data Retention Period (days)</Label>
              <select
                id="dataRetention"
                value={dataPrivacySettings.dataRetention}
                onChange={(e) => onUpdatePrivacy({ dataRetention: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={90}>90 days</option>
                <option value={180}>180 days</option>
                <option value={365}>1 year</option>
                <option value={730}>2 years</option>
                <option value={1095}>3 years</option>
                <option value={-1}>Never delete</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Backup & Sync Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <HardDrive className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Automatic Backup</p>
                  <p className="text-sm text-gray-600">Automatically backup your data</p>
                </div>
              </div>
              <Switch
                checked={backupSettings.autoBackup}
                onCheckedChange={(value) => onUpdateBackup({ autoBackup: value })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Cloud Sync</p>
                  <p className="text-sm text-gray-600">Sync data across all your devices</p>
                </div>
              </div>
              <Switch
                checked={backupSettings.cloudSync}
                onCheckedChange={(value) => onUpdateBackup({ cloudSync: value })}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="backupFrequency">Backup Frequency</Label>
              <select
                id="backupFrequency"
                value={backupSettings.backupFrequency}
                onChange={(e) => onUpdateBackup({ backupFrequency: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="retentionPeriod">Backup Retention (days)</Label>
              <select
                id="retentionPeriod"
                value={backupSettings.retentionPeriod}
                onChange={(e) => onUpdateBackup({ retentionPeriod: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={30}>30 days</option>
                <option value={60}>60 days</option>
                <option value={90}>90 days</option>
                <option value={180}>180 days</option>
                <option value={365}>1 year</option>
              </select>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Last Backup</span>
              <Badge variant="outline" className="text-xs">
                {formatDate(backupSettings.lastBackup)}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Backup Size</span>
              <span className="text-sm font-medium">{backupSettings.backupSize}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Data Export & Account Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-4 rounded-lg transition-colors"
            style={{
              backgroundColor: `${themeColors.primary}15`,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: `${themeColors.primary}30`
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Download className="h-5 w-5" style={{ color: themeColors.primary }} />
              <div>
                <p className="font-medium" style={{ color: textColor }}>Export Your Data</p>
                <p className="text-sm" style={{ color: subtextColor }}>Download a copy of all your data</p>
              </div>
            </div>
            <Button
              onClick={onExportData}
              className="w-full hover:opacity-90"
              style={{
                backgroundColor: themeColors.primary,
                color: '#fff'
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
          
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-3 mb-3">
              <Trash2 className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-red-800">Delete Account</p>
                <p className="text-sm text-red-600">Permanently delete your account and all data</p>
              </div>
            </div>
            <Button 
              variant="destructive" 
              onClick={onDeleteAccount}
              className="w-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DataPrivacySettings 