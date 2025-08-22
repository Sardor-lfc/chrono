import React from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageCircle } from 'lucide-react'
import { useMessages } from '@/contexts/MessagesContext'

interface PortalHeaderProps {
  // Removed onOpenMessages since we're using global context now
}

const PortalHeader: React.FC<PortalHeaderProps> = () => {
  const { openMessages } = useMessages()
  return (
    <div className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Client Portal</h1>
              <p className="text-sm text-gray-600">Comprehensive client management and project tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2" onClick={openMessages}>
              <MessageCircle className="h-4 w-4" />
              Messages
            </Button>
            <Avatar>
              <AvatarImage src="/api/placeholder/32/32" alt="Client" />
              <AvatarFallback>TC</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortalHeader 