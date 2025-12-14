'use client'

import { useState } from 'react'
import { DetectedGap } from './types'
import { mockDetectedGaps, mockStats, mockTimelineEntries, mockCalendars } from './mockData'
import {
  PageHeader,
  StatsCards,
  GapsList,
  ConnectedCalendars,
  ProTipCard,
  TodayTimeline
} from './components'

export default function SmartMeetingDetectorPage() {
  const [gaps, setGaps] = useState<DetectedGap[]>(mockDetectedGaps)
  const [selectedGapId, setSelectedGapId] = useState<number | null>(null)
  const [loggedEntries, setLoggedEntries] = useState<number[]>([])
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = () => {
    setIsScanning(true)
    setTimeout(() => setIsScanning(false), 2000)
  }

  const handleLogEntry = (id: number) => {
    setLoggedEntries((prev) => [...prev, id])
    setTimeout(() => {
      setGaps((prev) => prev.filter((g) => g.id !== id))
    }, 500)
  }

  const handleDismiss = (id: number) => {
    setGaps((prev) => prev.filter((g) => g.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <PageHeader isScanning={isScanning} onScan={handleScan} />

        <StatsCards stats={mockStats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GapsList
            gaps={gaps}
            selectedGapId={selectedGapId}
            loggedEntries={loggedEntries}
            onSelectGap={setSelectedGapId}
            onLogEntry={handleLogEntry}
            onDismiss={handleDismiss}
          />

          <div className="space-y-6">
            <ConnectedCalendars calendars={mockCalendars} />
            <ProTipCard />
            <TodayTimeline entries={mockTimelineEntries} />
          </div>
        </div>
      </div>
    </div>
  )
}
