"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, Loader2, LogIn } from 'lucide-react'
import { useSettings } from './SettingsProvider'

interface SettingsLoadingStatesProps {
  status: 'loading' | 'authenticated' | 'unauthenticated'
}

const SettingsLoadingStates: React.FC<SettingsLoadingStatesProps> = ({ status }) => {
  const { loading, error, userProfile, fetchUserProfile } = useSettings()

  console.log('SettingsLoadingStates - status:', status)
  console.log('SettingsLoadingStates - loading:', loading)
  console.log('SettingsLoadingStates - error:', error)
  console.log('SettingsLoadingStates - userProfile:', userProfile)

  // Loading state
  if (status === 'loading' || (status === 'authenticated' && loading)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          <span className="text-lg text-gray-600">Loading settings...</span>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-xl">Authentication Required</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              You need to be logged in to access your settings.
            </p>
            <Button 
              onClick={() => window.location.href = '/login'} 
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Error state - but still render content if we have userProfile
  if (error && !userProfile && status === 'authenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-xl">Error Loading Settings</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-red-600">{error}</p>
            <Button 
              onClick={fetchUserProfile} 
              variant="outline" 
              className="w-full"
            >
              <Loader2 className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // If we reach here, we should render the main content
  // This will allow SettingsContent to render even if there are minor errors
  console.log('SettingsLoadingStates - rendering null, allowing main content to render')
  return null
}

export default SettingsLoadingStates 