"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

const Calendar = dynamic(() => import('../../pages/HomeCalendar/Calendar'), {
  ssr: false
})

export default function HomePage() {
  const [dailyStats, setDailyStats] = useState<any>(null)

  const handleStatsChange = useCallback((stats: any) => {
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