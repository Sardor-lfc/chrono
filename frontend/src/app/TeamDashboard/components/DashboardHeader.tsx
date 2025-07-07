"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Activity, BarChart3, TrendingUp } from 'lucide-react'
import { DashboardView } from '../types'

interface DashboardHeaderProps {
  selectedView: DashboardView
  onViewChange: (view: DashboardView) => void
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ selectedView, onViewChange }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Dashboard</h1>
          <p className="text-gray-600">Real-time collaboration and workload insights</p>
        </div>
        <div className="flex items-center gap-2 -mt-6">
          <Button 
            variant={selectedView === 'overview' ? 'default' : 'outline'}
            onClick={() => onViewChange('overview')}
            className="gap-2"
          >
            <Activity className="h-4 w-4" />
            Overview
          </Button>
       
        </div>
      </div>
    </div>
  )
}

export default DashboardHeader 