import { ProjectEntry } from '@/types/ProjectEntry'
import { ProjectProfitability, OverallMetrics } from './types'
import { TranslationKeys } from '@/app/Personalization/i18n'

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

export function getMarginBadgeColor(margin: number): string {
  if (margin > 25) return 'bg-green-100 text-green-800 border-green-200'
  if (margin > 15) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  if (margin > 5) return 'bg-orange-100 text-orange-800 border-orange-200'
  return 'bg-red-100 text-red-800 border-red-200'
}

export function getProgressBarColor(margin: number): string {
  if (margin > 25) return 'bg-green-500'
  if (margin > 15) return 'bg-yellow-500'
  if (margin > 5) return 'bg-orange-500'
  return 'bg-red-500'
}

// returns translated budget status text
export function getBudgetStatusText(timeSpent: number, budgetHours: number, t: TranslationKeys): string {
  if (budgetHours === 0) return t.advancedAnalytics.budget.noBudget

  const ratio = timeSpent / budgetHours
  const percentage = Math.abs(ratio - 1) * 100

  if (timeSpent > budgetHours) {
    return `${percentage.toFixed(1)}% ${t.advancedAnalytics.budget.overBudget}`
  }
  return `${percentage.toFixed(1)}% ${t.advancedAnalytics.budget.underBudget}`
}

export function calculateAvgHourlyRate(projects: ProjectEntry[]): number {
  if (projects.length === 0) return 0
  const total = projects.reduce((sum, p) => sum + (p.hourlyRate || 0), 0)
  return total / projects.length
}

export function calculateTotalHoursWorked(projects: ProjectEntry[]): number {
  return projects.reduce((sum, p) => sum + (p.timeSpent || 0), 0)
}

// returns translated insight message based on time distribution
export function getTimeAnalysisInsight(
  categories: { category: string; hours: number; percentage: number }[],
  t: TranslationKeys
): string {
  if (categories.length === 0) return ''

  const topCategory = categories.reduce((prev, current) =>
    prev.hours > current.hours ? prev : current
  )

  const meetingCategory = categories.find(cat =>
    cat.category.toLowerCase().includes('meeting')
  )
  const meetingPercentage = meetingCategory?.percentage ?? 0

  if (meetingPercentage > 40) {
    return t.advancedAnalytics.insights.highMeetingTime
      .replace('{percentage}', String(meetingPercentage))
  }

  if (topCategory.percentage > 60) {
    return t.advancedAnalytics.insights.focusedOnCategory
      .replace('{category}', topCategory.category)
      .replace('{percentage}', String(topCategory.percentage))
  }

  return t.advancedAnalytics.insights.wellBalanced
}
