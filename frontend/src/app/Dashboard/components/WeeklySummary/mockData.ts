// mock data for weekly summary - replace with real API data later

export const MOCK_WEEKLY_SUMMARY = {
  user: {
    name: 'Alex Johnson',
    email: 'alex.johnson@company.com',
  },
  period: {
    start: 'Dec 2, 2024',
    end: 'Dec 8, 2024',
    weekNumber: 49,
  },

  // time spent on each project
  timeDistribution: [
    { project: 'E-commerce Redesign', hours: 18.5, percentage: 46, color: '#4361ee' },
    { project: 'Mobile App v2.0', hours: 12, percentage: 30, color: '#7209b7' },
    { project: 'API Integration', hours: 6, percentage: 15, color: '#f72585' },
    { project: 'Internal Tools', hours: 3.5, percentage: 9, color: '#4cc9f0' },
  ],

  // main numbers
  metrics: {
    totalHours: 40,
    previousWeekHours: 38.5,
    averageHours: 39,
    focusTime: 28,
    meetingTime: 8,
    adminTime: 4,
    efficiency: 82,
    previousEfficiency: 78,
  },

  // when you work best
  productiveHours: {
    best: { start: '9:00 AM', end: '11:30 AM', label: 'Morning Focus' },
    good: { start: '2:00 PM', end: '4:00 PM', label: 'Afternoon Sprint' },
    low: { start: '12:00 PM', end: '1:30 PM', label: 'Post-Lunch Dip' },
  },

  // hours per day
  dailyBreakdown: [
    { day: 'Mon', hours: 8.5, target: 8 },
    { day: 'Tue', hours: 9, target: 8 },
    { day: 'Wed', hours: 7.5, target: 8 },
    { day: 'Thu', hours: 8, target: 8 },
    { day: 'Fri', hours: 7, target: 8 },
  ],

  // badges earned this week
  achievements: [
    {
      name: 'Early Bird',
      description: 'Started work before 8 AM for 3 days',
      icon: '🌅',
      rarity: 'common'
    },
    {
      name: 'Focus Master',
      description: '4+ hours of uninterrupted work',
      icon: '🎯',
      rarity: 'rare'
    },
  ],

  // streak info
  streak: {
    current: 12,
    longest: 23,
    type: 'Daily logging',
  },

  // ai tips
  insights: [
    {
      type: 'positive',
      title: 'Great productivity increase!',
      message: 'Your efficiency jumped from 78% to 82% this week. Your morning focus sessions are paying off.',
    },
    {
      type: 'suggestion',
      title: 'Consider shorter meetings',
      message: 'You spent 8 hours in meetings. Breaking them into 25-min slots could save 2+ hours weekly.',
    },
    {
      type: 'warning',
      title: 'Wednesday dip detected',
      message: 'You logged 30 mins less than usual on Wednesday. Mid-week breaks might help maintain energy.',
    },
  ],

  // task stats
  tasksCompleted: 14,
  tasksPending: 6,

  // how you compare to team
  teamComparison: {
    yourHours: 40,
    teamAverage: 37.5,
    yourEfficiency: 82,
    teamEfficiency: 75,
  },
}
