"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import client components with no SSR
const PieChart = dynamic(() => import('../../pages/pieChart/pieChart'), {
  ssr: false
})
const Calendar = dynamic(() => import('../../pages/HomeCalendar/Calendar'), {
  ssr: false
})

export default function HomePage() {
  const [dailyStats, setDailyStats] = useState<any>(null)

  // Memoize the stats change handler to prevent infinite re-renders
  const handleStatsChange = useCallback((stats: any) => {
    setDailyStats(stats);
  }, []);

  return (
    <div className="h-full w-full">
      {/* Main Content Grid - Full Page */}
      <div className="grid grid-cols-12 gap-0 h-full">
        {/* Calendar Section - 75% */}
        <div className="col-span-9 h-full">
          <div className="h-full border-r border-gray-200">
            <Calendar onStatsChange={handleStatsChange} />
          </div>
        </div>

        {/* Quick Actions & Analytics Section - 25% */}
        <div className="col-span-3 h-full p-6 space-y-6 overflow-y-auto bg-gray-50">
          {/* Pie Chart Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Overview</h3>
            <PieChart dailyStats={dailyStats} />
          </div>

          {/* Quick Actions Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>

              {/* Tracking Status */}
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">Status</div>
                    <div className="text-sm font-medium text-gray-900 mt-1">Paused</div>
                  </div>
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
                <button className="w-full bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m6-6V7a2 2 0 00-2-2H5a2 2 0 00-2-2v3m14 0v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3m14 0H3" />
                  </svg>
                  Start Session
                </button>
              </div>

              {/* Quick Action Buttons */}
            
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 