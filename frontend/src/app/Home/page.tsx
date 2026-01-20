"use client";

import React, { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { useSession } from 'next-auth/react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { TranslationProvider } from '../Personalization/i18n/TranslationContext'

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
  const { data: session } = useSession()
  const [dailyStats, setDailyStats] = useState<DailyStats | null>(null)

  const handleStatsChange = useCallback((stats: DailyStats) => {
    setDailyStats(stats);
  }, []);

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <div className="h-full w-full">
          <div className="grid grid-cols-12 gap-0 h-full">
            <div className="col-span-12 h-full">
              <div className="h-full">
                <Calendar onStatsChange={handleStatsChange} />
              </div>
            </div>
          </div>
        </div>
      </TranslationProvider>
    </ProtectedRoute>
  )
}
