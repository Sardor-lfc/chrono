import React from 'react'
import { PieChart } from 'lucide-react'
import { ThemeColors, ProjectTime } from './types'
import SummaryCard from './SummaryCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

// shows a bar chart of time spent on each project
// plus a legend with hours and percentages

interface TimeDistributionCardProps {
  data: ProjectTime[]
  themeColors: ThemeColors
}

export default function TimeDistributionCard({ data, themeColors }: TimeDistributionCardProps) {
  const { t } = useTranslation()
  return (
    <SummaryCard title={t.dashboard.weeklySummary.timeByProject} icon={PieChart} themeColors={themeColors}>
      {/* horizontal bar showing project distribution */}
      <ProjectBar data={data} />

      {/* legend explaining each color */}
      <ProjectLegend data={data} themeColors={themeColors} />
    </SummaryCard>
  )
}

// the colored bar at the top
function ProjectBar({ data }: { data: ProjectTime[] }) {
  return (
    <div className="flex h-3 rounded-full overflow-hidden mb-3">
      {data.map((item, index) => (
        <div
          key={index}
          style={{
            width: `${item.percentage}%`,
            backgroundColor: item.color
          }}
          title={`${item.project}: ${item.hours}h`}
        />
      ))}
    </div>
  )
}

// list of projects with their colors and hours
function ProjectLegend({ data, themeColors }: { data: ProjectTime[]; themeColors: ThemeColors }) {
  return (
    <div className="space-y-2">
      {data.map((item, index) => (
        <div key={index} className="flex items-center justify-between text-sm">
          {/* project name with color dot */}
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span style={{ color: themeColors.primary }}>
              {item.project}
            </span>
          </div>

          {/* hours and percentage */}
          <span style={{ color: themeColors.secondary }}>
            {item.hours}h ({item.percentage}%)
          </span>
        </div>
      ))}
    </div>
  )
}
