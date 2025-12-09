// main component - this is what most people will import
export { default as WeeklySummarySection } from './WeeklySummarySection'

// types - useful if you need to pass data around
export type {
  ThemeColors,
  WeeklySummaryData,
  WeeklyMetrics,
  ProjectTime,
  DailyHours,
  ProductivityPattern,
  Achievement,
  Streak,
  Insight,
  TeamComparison
} from './types'

// mock data - for testing and development
export { MOCK_WEEKLY_SUMMARY } from './mockData'

// individual cards - if someone needs just one part
export { default as QuickStatsRow } from './QuickStatsRow'
export { default as TimeDistributionCard } from './TimeDistributionCard'
export { default as DailyBreakdownCard } from './DailyBreakdownCard'
export { default as ProductivityPatternsCard } from './ProductivityPatternsCard'
export { default as AIInsightsCard } from './AIInsightsCard'
export { default as AchievementsCard } from './AchievementsCard'
export { default as StreakCard } from './StreakCard'
export { default as TeamComparisonCard } from './TeamComparisonCard'
export { default as SummaryCard } from './SummaryCard'
