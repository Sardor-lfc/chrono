"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

// Use local Calendar component instead of importing from pages folder
const Calendar = dynamic(() => import('./Calendar'), {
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