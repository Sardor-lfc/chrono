import { AlertCircle, Clock, TrendingUp, Zap } from 'lucide-react'
import { Stats } from '../types'

interface StatsCardsProps {
  stats: Stats
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <StatCard
        label="Gaps Detected"
        value={stats.totalGapsDetected.toString()}
        subtext="This week"
        icon={<AlertCircle className="w-6 h-6 text-orange-500" />}
        iconBg="bg-orange-100"
      />

      <StatCard
        label="Hours Recovered"
        value={`${stats.hoursRecovered}h`}
        subtext="+23% from last week"
        subtextColor="text-green-500"
        showTrend
        icon={<Clock className="w-6 h-6 text-green-500" />}
        iconBg="bg-green-100"
      />

      <StatCard
        label="Billable Recovered"
        value={stats.billableRecovered}
        subtext="Based on avg rate"
        icon={<TrendingUp className="w-6 h-6 text-blue-500" />}
        iconBg="bg-blue-100"
      />

      <StatCard
        label="AI Accuracy"
        value={`${stats.accuracyRate}%`}
        subtext="Suggestion match rate"
        icon={<Zap className="w-6 h-6 text-purple-500" />}
        iconBg="bg-purple-100"
      />
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  subtext: string
  subtextColor?: string
  showTrend?: boolean
  icon: React.ReactNode
  iconBg: string
}

function StatCard({ label, value, subtext, subtextColor = 'text-slate-400', showTrend, icon, iconBg }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
        <div className={`p-3 ${iconBg} rounded-xl`}>
          {icon}
        </div>
      </div>
      <p className={`text-xs ${subtextColor} mt-2 flex items-center gap-1`}>
        {showTrend && <TrendingUp className="w-3 h-3" />}
        {subtext}
      </p>
    </div>
  )
}
