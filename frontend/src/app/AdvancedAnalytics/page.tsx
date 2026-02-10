"use client"

import React, { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useAnalyticsData } from './hooks/useAnalyticsData'
import { TimeRangeValue } from './types'
import { TranslationProvider } from '@/app/Personalization/i18n/TranslationContext'

import PageHeader from './components/PageHeader'
import MetricsOverview from './components/MetricsOverview'
import ProfitabilityAnalysis from './components/ProfitabilityAnalysis'
import ProjectOverview from './components/ProjectOverview'
import TimeCategories from './components/TimeCategories'

// main content - separated so it can use the translation context
const AnalyticsContent = () => {
  const [timeRange, setTimeRange] = useState<TimeRangeValue>('week')

  const {
    projects,
    projectsLoading,
    projectsError,
    timeCategories,
    categoriesLoading,
    overallMetrics,
    completedProjects,
    inProgressProjects,
    totalHoursWorked,
    avgHourlyRate
  } = useAnalyticsData()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-3 sm:p-4 md:p-6">
      <PageHeader
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
      />

      <MetricsOverview
        totalProjects={projects.length}
        inProgressProjects={inProgressProjects}
        totalHoursWorked={totalHoursWorked}
        avgHourlyRate={avgHourlyRate}
        totalProfit={overallMetrics.totalProfit}
        overallMargin={overallMetrics.overallMargin}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <ProfitabilityAnalysis
            overallMetrics={overallMetrics}
            projectsLoading={projectsLoading}
            projectsError={projectsError}
            totalProjects={projects.length}
          />
        </div>

        <div className="space-y-4 sm:space-y-6">
          <ProjectOverview
            completedProjects={completedProjects}
            inProgressProjects={inProgressProjects}
            totalProjects={projects.length}
          />

          <TimeCategories
            timeCategories={timeCategories}
            isLoading={categoriesLoading}
          />
        </div>
      </div>
    </div>
  )
}

// wrapper that provides translation context
const AdvancedAnalytics = () => {
  const { data: session } = useSession()

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
      <AnalyticsContent />
    </TranslationProvider>
  )
}

export default AdvancedAnalytics
