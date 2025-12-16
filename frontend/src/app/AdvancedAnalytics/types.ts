// Shared types for the AdvancedAnalytics feature

export interface ProjectProfitability {
  name: string
  client: string
  revenue: number
  cost: number
  profit: number
  margin: number
  status: 'in-progress' | 'completed'
  budgetHours: number
  timeSpent: number
  hourlyRate: number
}

export interface OverallMetrics {
  totalRevenue: number
  totalCost: number
  totalProfit: number
  overallMargin: number
  projects: ProjectProfitability[]
}

// Props for the time range selector
export type TimeRangeValue = 'week' | 'month' | 'quarter' | 'year'
