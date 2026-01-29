import { Clock, Calendar, Moon, Coffee, AlertCircle } from 'lucide-react'

// shared icon map for alert types, used by WellnessCard and AlertList
export const ALERT_TYPE_ICONS: Record<string, typeof Clock> = {
  overtime: Clock,
  weekend_work: Calendar,
  late_nights: Moon,
  no_breaks: Coffee,
  vacation: Calendar,
  workload: AlertCircle,
}

export const RISK_FACTOR_ICONS: Record<string, typeof Clock> = {
  'Overtime Hours': Clock,
  'Late Night Work': Moon,
  'Weekend Work': Calendar,
  'No Breaks': Coffee,
}

// risk level colors, sorted worst-to-best so we can reuse the order elsewhere
export const RISK_ORDER: Record<string, number> = {
  critical: 0,
  high: 1,
  moderate: 2,
  low: 3,
}

export const COLORS = {
  green: '#22c55e',
  yellow: '#eab308',
  orange: '#f97316',
  red: '#ef4444',
  purple: '#7c3aed',
} as const
