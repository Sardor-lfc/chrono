"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import client components with no SSR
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
        {/* Calendar Section - Full Width */}
        <div className="col-span-12 h-full">
          <div className="h-full">
            <Calendar onStatsChange={handleStatsChange} />
          </div>
        </div>
      </div>
    </div>
  )
} 