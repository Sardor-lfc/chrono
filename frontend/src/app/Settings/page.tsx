"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import client components with no SSR
const PieChart = dynamic(() => import('../../pages/pieChart/pieChart'), {
  ssr: false
})

export default function SettingsPage() {
  const [dailyStats, setDailyStats] = useState<any>(null)

  // Memoize the stats change handler to prevent infinite re-renders
  const handleStatsChange = useCallback((stats: any) => {
    setDailyStats(stats);
  }, []);

  return (
    <div className="h-full w-full">
      {/* Main Content Grid - Full Page */}
      <div className="grid grid-cols-12 gap-0 h-full">
        {/* Main Content Section - 75% */}
        <div className="col-span-9 h-full">
          <div className="h-full border-r border-gray-200 p-6">
            <div className="h-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
              {/* Content will be added here */}
            </div>
          </div>
        </div>

        {/* Analytics Section - 25% */}
        <div className="col-span-3 h-full p-6 space-y-6 overflow-y-auto bg-gray-50">
          {/* Pie Chart Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Overview</h3>
            <PieChart dailyStats={dailyStats} />
          </div>

          {/* Quick Actions Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            {/* Quick actions will be added here */}
          </div>
        </div>
      </div>
    </div>
  )
} 