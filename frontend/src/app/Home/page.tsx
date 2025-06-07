"use client";

import React, { useState } from 'react'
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

  return (
    <div className="h-full w-full">
      {/* Main Content Grid - Full Page */}
      <div className="grid grid-cols-12 gap-0 h-full">
        {/* Calendar Section - 75% */}
        <div className="col-span-9 h-full">
          <div className="h-full border-r border-gray-200">
            <Calendar onStatsChange={setDailyStats} />
          </div>
        </div>

        {/* Analytics Section - 25% */}
        <div className="col-span-3 h-full">
          <div className="h-full bg-white p-6">
            <PieChart dailyStats={dailyStats} />
          </div>
        </div>
      </div>
    </div>
  )
} 