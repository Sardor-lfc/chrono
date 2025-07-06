import React from 'react'
import { Button } from '@/components/ui/button'
import { Users, Archive } from 'lucide-react'

interface ClientTabsProps {
  activeTab: 'active' | 'archived'
  onTabChange: (tab: 'active' | 'archived') => void
  activeCount: number
  archivedCount: number
}

export default function ClientTabs({ activeTab, onTabChange, activeCount, archivedCount }: ClientTabsProps) {
  return (
    <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
      <Button
        variant={activeTab === 'active' ? 'default' : 'ghost'}
        onClick={() => onTabChange('active')}
        className={`flex items-center gap-2 ${
          activeTab === 'active' 
            ? 'bg-white shadow-sm text-gray-900' 
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <Users className="h-4 w-4" />
        Active Clients
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
          {activeCount}
        </span>
      </Button>
      
      <Button
        variant={activeTab === 'archived' ? 'default' : 'ghost'}
        onClick={() => onTabChange('archived')}
        className={`flex items-center gap-2 ${
          activeTab === 'archived' 
            ? 'bg-white shadow-sm text-gray-900' 
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <Archive className="h-4 w-4" />
        Archived Clients
        <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
          {archivedCount}
        </span>
      </Button>
    </div>
  )
} 