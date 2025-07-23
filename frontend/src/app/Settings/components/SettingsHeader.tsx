import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Settings, Save, Download, Upload, User } from 'lucide-react'

interface UserProfileData {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  jobTitle?: string;
  company?: string;
  timezone?: string;
  dateJoined?: string;
  lastLogin?: string;
  phoneNumber?: string;
  bio?: string;
}

interface SettingsHeaderProps {
  userProfile: UserProfileData
  onSave: () => void
  onExport: () => void
  onImport: () => void
}

const SettingsHeader: React.FC<SettingsHeaderProps> = ({ 
  userProfile, 
  onSave, 
  onExport, 
  onImport 
}) => {
  // Generate initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Settings className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-sm text-gray-600">Manage your account preferences and application settings</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                <AvatarImage 
                  src={userProfile.avatar} 
                  alt={userProfile.name}
                  className="object-cover"
                />
                <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold">
                  {getInitials(userProfile.name)}
                </AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-semibold text-gray-900">{userProfile.name}</p>
                <p className="text-gray-500">{userProfile.email}</p>
                {userProfile.jobTitle && (
                  <p className="text-xs text-gray-400">{userProfile.jobTitle}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={onExport} className="gap-2 hover:bg-gray-50">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={onImport} className="gap-2 hover:bg-gray-50">
                <Upload className="h-4 w-4" />
                Import
              </Button>
              <Button size="sm" onClick={onSave} className="gap-2 bg-purple-600 hover:bg-purple-700">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsHeader 