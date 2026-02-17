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
    <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-full sm:w-fit">
      <Button
        variant={activeTab === 'active' ? 'default' : 'ghost'}
        onClick={() => onTabChange('active')}
        className={`flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial text-xs sm:text-sm ${
          activeTab === 'active'
            ? 'bg-white shadow-sm text-gray-900'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Active Clients</span>
        <span className="sm:hidden">Active</span>
        <span className="bg-blue-100 text-blue-800 text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
          {activeCount}
        </span>
      </Button>

      <Button
        variant={activeTab === 'archived' ? 'default' : 'ghost'}
        onClick={() => onTabChange('archived')}
        className={`flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial text-xs sm:text-sm ${
          activeTab === 'archived'
            ? 'bg-white shadow-sm text-gray-900'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <Archive className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Archived Clients</span>
        <span className="sm:hidden">Archived</span>
        <span className="bg-gray-100 text-gray-800 text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
          {archivedCount}
        </span>
      </Button>
    </div>
  )
} 