import { LucideIcon } from 'lucide-react'

export type GapColor = 'blue' | 'purple' | 'amber' | 'green'

export type GapType = 'meeting' | 'break'

export interface DetectedGap {
  id: number
  type: GapType
  title: string
  calendarTime: string
  duration: string
  attendees: string[]
  suggestedProject: string
  suggestedTask: string
  confidence: number
  icon: LucideIcon
  color: GapColor
}

export interface Stats {
  totalGapsDetected: number
  hoursRecovered: number
  billableRecovered: string
  accuracyRate: number
}

export interface ColorClasses {
  bg: string
  text: string
  border: string
  light: string
}

export interface TimelineEntry {
  time: string
  label: string
  status: 'logged' | 'missing' | 'break'
  isLast?: boolean
}

export interface ConnectedCalendar {
  name: string
  email: string
  connected: boolean
  icon: 'google' | 'outlook'
}
