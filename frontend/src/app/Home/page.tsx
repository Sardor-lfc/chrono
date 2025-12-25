"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

// lazy load the calendar to improve initial page load
const Calendar = dynamic(() => import('./Calendar'), {
  ssr: false
})

// stats that get passed from calendar to parent
interface DailyStats {
  totalHours?: number;
  activitiesCount?: number;
  tasksCount?: number;
  sessionsCount?: number;
}

export default function HomePage() {
  // tracks daily productivity stats from the calendar
  const [dailyStats, setDailyStats] = useState<DailyStats | null>(null)

  // updates stats when calendar data changes
  const handleStatsChange = useCallback((stats: DailyStats) => {
    setDailyStats(stats);
  }, []);

  return (
    <ProtectedRoute>
      <div className="h-full w-full">
        <div className="grid grid-cols-12 gap-0 h-full">
          <div className="col-span-12 h-full">
            <div className="h-full">
              <Calendar onStatsChange={handleStatsChange} />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
