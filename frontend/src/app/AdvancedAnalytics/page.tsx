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
import { useTheme } from '@/contexts/ThemeContext'
import { PageLayout } from '@/components/layout'

const AnalyticsContent = () => {
  const [timeRange, setTimeRange] = useState<TimeRangeValue>('week')
  const { themeColors } = useTheme()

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
    <PageLayout>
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
    </PageLayout>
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
