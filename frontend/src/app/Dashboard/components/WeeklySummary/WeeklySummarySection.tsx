'use client'

import React, { useState } from 'react'
import { Calendar, ChevronDown, ChevronUp } from 'lucide-react'

// types
import { ThemeColors, WeeklySummaryData } from './types'

// child components - each handles its own piece
import QuickStatsRow from './QuickStatsRow'
import TimeDistributionCard from './TimeDistributionCard'
import DailyBreakdownCard from './DailyBreakdownCard'
import ProductivityPatternsCard from './ProductivityPatternsCard'
import AIInsightsCard from './AIInsightsCard'
import AchievementsCard from './AchievementsCard'
import StreakCard from './StreakCard'
import TeamComparisonCard from './TeamComparisonCard'

// hook for real data
import { useWeeklySummary } from '../../hooks/useWeeklySummary'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface WeeklySummarySectionProps {
  themeColors: ThemeColors
}

// main component - wraps the whole weekly summary section
export default function WeeklySummarySection({ themeColors }: WeeklySummarySectionProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const { t } = useTranslation()

  // fetch real data from API
  const { weeklySummary, loading, error } = useWeeklySummary()

  // loading state
  if (loading) {
    return (
      <div className="rounded-xl shadow-sm overflow-hidden p-8 text-center"
        style={{ backgroundColor: themeColors.background, border: `1px solid ${themeColors.secondary}30` }}>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    )
  }

  // error state
  if (error || !weeklySummary) {
    return (
      <div className="rounded-xl shadow-sm overflow-hidden p-8 text-center"
        style={{ backgroundColor: themeColors.background, border: `1px solid ${themeColors.secondary}30` }}>
        <p className="text-gray-500">{t.dashboard.messages.unableToLoad}</p>
      </div>
    )
  }

  const data = weeklySummary as WeeklySummaryData

  return (
    <div
      className="rounded-xl shadow-sm overflow-hidden"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      {/* clickable header to expand/collapse */}
      <SectionHeader
        period={data.period}
        totalHours={data.metrics.totalHours}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        themeColors={themeColors}
      />

      {/* all the cards - only shown when expanded */}
      {isExpanded && (
        <SectionContent data={data} themeColors={themeColors} />
      )}
    </div>
  )
}

// the header bar with gradient background
function SectionHeader({
  period,
  totalHours,
  isExpanded,
  onToggle,
  themeColors
}: {
  period: WeeklySummaryData['period']
  totalHours: number
  isExpanded: boolean
  onToggle: () => void
  themeColors: ThemeColors
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full p-4 flex items-center justify-between transition-all duration-300 hover:shadow-lg group relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.primary} 50%, ${themeColors.secondary} 100%)`,
        backgroundSize: '200% 200%',
        animation: 'gradientShift 8s ease infinite',
      }}
    >
      {/* shimmer effect on hover */}
      <ShimmerOverlay />

      {/* floating particles for visual interest */}
      <FloatingParticles />

      {/* left side - icon and title */}
      <div className="flex items-center gap-3 relative z-10">
        <PulsingIcon />
        <HeaderText period={period} />
      </div>

      {/* right side - total hours and chevron */}
      <div className="flex items-center gap-4 relative z-10">
        <TotalHoursDisplay hours={totalHours} />
        <ExpandCollapseButton isExpanded={isExpanded} />
      </div>

      {/* css for animations */}
      <HeaderAnimations />
    </button>
  )
}

// visual effects for the header
function ShimmerOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
        animation: 'shimmer 2s infinite',
      }}
    />
  )
}

function FloatingParticles() {
  // positions for the floating dots
  const particles = [
    { size: 'w-2 h-2', top: '20%', left: '10%', delay: '0s' },
    { size: 'w-1 h-1', top: '60%', left: '25%', delay: '1s' },
    { size: 'w-1.5 h-1.5', top: '30%', left: '80%', delay: '2s' },
    { size: 'w-1 h-1', top: '70%', left: '60%', delay: '0.5s' },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <div
          key={i}
          className={`absolute ${p.size} bg-white/20 rounded-full animate-float`}
          style={{ top: p.top, left: p.left, animationDelay: p.delay }}
        />
      ))}
    </div>
  )
}

function PulsingIcon() {
  return (
    <div className="relative">
      {/* ping animation behind the icon */}
      <div
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ backgroundColor: 'white' }}
      />
      {/* actual icon container */}
      <div className="relative p-2 rounded-full bg-white/20 backdrop-blur-sm">
        <Calendar className="w-5 h-5 text-white" />
      </div>
    </div>
  )
}

function HeaderText({ period }: { period: WeeklySummaryData['period'] }) {
  const { t } = useTranslation()
  return (
    <div className="text-left">
      <h2 className="text-lg font-semibold text-white drop-shadow-md flex items-center gap-2">
        {t.dashboard.weeklySummary.title}
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm font-normal">
          {t.dashboard.weeklySummary.aiPowered}
        </span>
      </h2>
      <p className="text-sm text-white/80">
        {period.start} - {period.end}
      </p>
    </div>
  )
}

function TotalHoursDisplay({ hours }: { hours: number }) {
  const { t } = useTranslation()
  return (
    <div className="text-right hidden sm:block">
      <p className="text-sm text-white/80">{t.dashboard.weeklySummary.totalHours}</p>
      <p className="text-2xl font-bold text-white drop-shadow-md">{hours}h</p>
    </div>
  )
}

function ExpandCollapseButton({ isExpanded }: { isExpanded: boolean }) {
  const Icon = isExpanded ? ChevronUp : ChevronDown

  return (
    <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
      <Icon className="w-5 h-5 text-white" />
    </div>
  )
}

function HeaderAnimations() {
  return (
    <style jsx>{`
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
        50% { transform: translateY(-10px) rotate(180deg); opacity: 0.6; }
      }
      .animate-float {
        animation: float 4s ease-in-out infinite;
      }
    `}</style>
  )
}

// all the cards laid out in a grid
function SectionContent({
  data,
  themeColors
}: {
  data: WeeklySummaryData
  themeColors: ThemeColors
}) {
  return (
    <div className="p-4 space-y-4">
      {/* quick stats at the top */}
      <QuickStatsRow metrics={data.metrics} themeColors={themeColors} />

      {/* two column layout for charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TimeDistributionCard data={data.timeDistribution} themeColors={themeColors} />
        <DailyBreakdownCard data={data.dailyBreakdown} themeColors={themeColors} />
      </div>

      {/* productivity patterns */}
      <ProductivityPatternsCard data={data.productiveHours} themeColors={themeColors} />

      {/* ai insights */}
      <AIInsightsCard insights={data.insights} themeColors={themeColors} />

      {/* achievements and streak side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AchievementsCard achievements={data.achievements} themeColors={themeColors} />
        <StreakCard streak={data.streak} themeColors={themeColors} />
      </div>

      {/* team comparison at the bottom */}
      <TeamComparisonCard data={data.teamComparison} themeColors={themeColors} />
    </div>
  )
}
