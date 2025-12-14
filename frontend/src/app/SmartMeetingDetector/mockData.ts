import { Video, Users, Coffee } from 'lucide-react'
import { DetectedGap, Stats, TimelineEntry, ConnectedCalendar } from './types'

export const mockDetectedGaps: DetectedGap[] = [
  {
    id: 1,
    type: 'meeting',
    title: 'Sprint Planning with Dev Team',
    calendarTime: '2:00 PM - 4:00 PM',
    duration: '2 hours',
    attendees: ['John Smith', 'Sarah Connor', 'Mike Johnson'],
    suggestedProject: 'Project Phoenix',
    suggestedTask: 'Sprint Planning',
    confidence: 95,
    icon: Video,
    color: 'blue'
  },
  {
    id: 2,
    type: 'meeting',
    title: 'Client Call - Acme Corp',
    calendarTime: '10:00 AM - 10:45 AM',
    duration: '45 min',
    attendees: ['Bob Wilson (Acme)', 'Jane Doe'],
    suggestedProject: 'Acme Corp - Website Redesign',
    suggestedTask: 'Client Communication',
    confidence: 88,
    icon: Users,
    color: 'purple'
  },
  {
    id: 3,
    type: 'break',
    title: 'Lunch Break',
    calendarTime: '12:00 PM - 1:00 PM',
    duration: '1 hour',
    attendees: [],
    suggestedProject: 'Non-Billable',
    suggestedTask: 'Break Time',
    confidence: 100,
    icon: Coffee,
    color: 'amber'
  }
]

export const mockStats: Stats = {
  totalGapsDetected: 12,
  hoursRecovered: 8.5,
  billableRecovered: '$1,275',
  accuracyRate: 94
}

export const mockTimelineEntries: TimelineEntry[] = [
  { time: '9:00 AM - 10:00 AM', label: 'Deep Work', status: 'logged' },
  { time: '10:00 AM - 10:45 AM', label: 'Client Call', status: 'missing' },
  { time: '11:00 AM - 12:00 PM', label: 'Code Review', status: 'logged' },
  { time: '12:00 PM - 1:00 PM', label: 'Lunch Break', status: 'break', isLast: true }
]

export const mockCalendars: ConnectedCalendar[] = [
  { name: 'Google Calendar', email: 'work@company.com', connected: true, icon: 'google' },
  { name: 'Outlook', email: 'Not connected', connected: false, icon: 'outlook' }
]
