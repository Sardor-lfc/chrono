import { ProjectEntry } from '@/types/ProjectEntry'
import { ProjectProfitability, OverallMetrics } from './types'

// Calculates profitability data for a single project
export function calculateProfitability(project: ProjectEntry): ProjectProfitability {
  const budgetHours = project.budgetHours || 0
  const timeSpent = project.timeSpent || 0
  const hourlyRate = project.hourlyRate || 0

  const revenue = budgetHours * hourlyRate
  const cost = timeSpent * hourlyRate
  const profit = revenue - cost
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0

  return {
    name: project.name,
    client: project.client,
    revenue,
    cost,
    profit,
    margin,
    status: project.status,
    budgetHours,
    timeSpent,
    hourlyRate
  }
}

// Calculates overall metrics from all projects
export function calculateOverallMetrics(projects: ProjectEntry[]): OverallMetrics {
  const profitabilityData = projects.map(calculateProfitability)

  const totalRevenue = profitabilityData.reduce((sum, p) => sum + p.revenue, 0)
  const totalCost = profitabilityData.reduce((sum, p) => sum + p.cost, 0)
  const totalProfit = totalRevenue - totalCost
  const overallMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0

  return {
    totalRevenue,
    totalCost,
    totalProfit,
    overallMargin,
    projects: profitabilityData
  }
}

// Returns badge color based on profit margin
export function getMarginBadgeColor(margin: number): string {
  if (margin > 25) return 'bg-green-100 text-green-800 border-green-200'
  if (margin > 15) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  if (margin > 5) return 'bg-orange-100 text-orange-800 border-orange-200'
  return 'bg-red-100 text-red-800 border-red-200'
}

// Returns progress bar color based on margin
export function getProgressBarColor(margin: number): string {
  if (margin > 25) return 'bg-green-500'
  if (margin > 15) return 'bg-yellow-500'
  if (margin > 5) return 'bg-orange-500'
  return 'bg-red-500'
}

// Calculates budget status text
export function getBudgetStatusText(timeSpent: number, budgetHours: number): string {
  if (budgetHours === 0) return 'No budget set'

  const ratio = timeSpent / budgetHours
  const percentage = Math.abs(ratio - 1) * 100

  if (timeSpent > budgetHours) {
    return `${percentage.toFixed(1)}% over time budget`
  }
  return `${percentage.toFixed(1)}% under time budget`
}

// Calculates average hourly rate from projects
export function calculateAvgHourlyRate(projects: ProjectEntry[]): number {
  if (projects.length === 0) return 0
  const total = projects.reduce((sum, p) => sum + (p.hourlyRate || 0), 0)
  return total / projects.length
}

// Calculates total hours worked across all projects
export function calculateTotalHoursWorked(projects: ProjectEntry[]): number {
  return projects.reduce((sum, p) => sum + (p.timeSpent || 0), 0)
}

// Analyzes time categories and returns an insight message
export function getTimeAnalysisInsight(categories: { category: string; hours: number; percentage: number }[]): string {
  if (categories.length === 0) return ''

  // Find the category with most hours
  const topCategory = categories.reduce((prev, current) =>
    prev.hours > current.hours ? prev : current
  )

  // Check if meetings take too much time
  const meetingCategory = categories.find(cat =>
    cat.category.toLowerCase().includes('meeting')
  )
  const meetingPercentage = meetingCategory?.percentage ?? 0

  if (meetingPercentage > 40) {
    return `High meeting time (${meetingPercentage}%). Consider if all meetings are necessary.`
  }

  if (topCategory.percentage > 60) {
    return `Most time spent on ${topCategory.category} (${topCategory.percentage}%). Good focus if this aligns with priorities.`
  }

  return 'Well-balanced time distribution across different activities.'
}
