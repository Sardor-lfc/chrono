import { ProductivityInsight } from '../types'

export const productivityInsights: ProductivityInsight[] = [
  {
    id: '1',
    title: 'Peak Performance Time',
    description: 'You\'re most productive between 9 AM - 11 AM. Schedule important tasks during this window.',
    type: 'tip',
    impact: 'high',
    category: 'time'
  },
  {
    id: '2',
    title: 'Break Reminder',
    description: 'You\'ve been working for 2.5 hours straight. Consider taking a 15-minute break.',
    type: 'warning',
    impact: 'medium',
    category: 'health'
  },
  {
    id: '3',
    title: 'Consistency Streak',
    description: 'Great job! You\'ve logged time for 12 consecutive days. Keep up the momentum!',
    type: 'achievement',
    impact: 'low',
    category: 'efficiency'
  },
  {
    id: '4',
    title: 'Focus Improvement',
    description: 'Try using the Pomodoro technique for better focus. Your current sessions average 45 minutes.',
    type: 'suggestion',
    impact: 'medium',
    category: 'focus'
  },
  {
    id: '5',
    title: 'Meeting Overload',
    description: 'You have 6 meetings scheduled today (60% of your time). Consider rescheduling non-essential ones.',
    type: 'warning',
    impact: 'high',
    category: 'time'
  }
] 