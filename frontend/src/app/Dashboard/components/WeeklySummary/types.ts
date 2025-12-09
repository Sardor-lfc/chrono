// all the types for the weekly summary feature
// keeping them in one place so they're easy to find and update

// theme colors passed down from the parent
export interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

// basic props that most cards need
export interface CardProps {
  themeColors: ThemeColors
}

// time spent on each project
export interface ProjectTime {
  project: string
  hours: number
  percentage: number
  color: string
}

// the main numbers we track
export interface WeeklyMetrics {
  totalHours: number
  previousWeekHours: number
  averageHours: number
  focusTime: number
  meetingTime: number
  adminTime: number
  efficiency: number
  previousEfficiency: number
}

// a time slot for productivity patterns
export interface TimeSlot {
  start: string
  end: string
  label: string
}

// when you work best during the day
export interface ProductivityPattern {
  best: TimeSlot
  good: TimeSlot
  low: TimeSlot
}

// hours worked on each day
export interface DailyHours {
  day: string
  hours: number
  target: number
}

// badges you can earn
export interface Achievement {
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

// your logging streak
export interface Streak {
  current: number
  longest: number
  type: string
}

// ai generated tip
export interface Insight {
  type: 'positive' | 'suggestion' | 'warning'
  title: string
  message: string
}

// how you compare to your team
export interface TeamComparison {
  yourHours: number
  teamAverage: number
  yourEfficiency: number
  teamEfficiency: number
}

// the date range for the summary
export interface Period {
  start: string
  end: string
  weekNumber: number
}

// everything combined - this is what we get from the API
export interface WeeklySummaryData {
  user: {
    name: string
    email: string
  }
  period: Period
  timeDistribution: ProjectTime[]
  metrics: WeeklyMetrics
  productiveHours: ProductivityPattern
  dailyBreakdown: DailyHours[]
  achievements: Achievement[]
  streak: Streak
  insights: Insight[]
  tasksCompleted: number
  tasksPending: number
  teamComparison: TeamComparison
}
