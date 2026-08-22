import useSWR from 'swr'
import {
  fetchSuggestionStats,
  fetchWeeklyPatterns,
  type SuggestionStats,
  type PatternsResponse,
} from '@/lib/api/timeSuggestionsApi'
import { ProductivityInsight } from '../types'

const TARGET_HOURS_PER_DAY = 6
const TOO_MANY_CATEGORIES = 8

interface CategoryShare {
  name: string
  entries: number
  percent: number
}

function topCategories(stats: SuggestionStats): CategoryShare[] {
  const entries = Object.entries(stats.categoryBreakdown ?? {})
  const total = entries.reduce((sum, [, count]) => sum + count, 0)
  if (!total) return []

  return entries
    .map(([name, count]) => ({ name, entries: count, percent: Math.round((count / total) * 100) }))
    .sort((a, b) => b.entries - a.entries)
    .slice(0, 5)
}

// all read off the tracked entries. an empty account just says so instead of showng
// encouragng numbers nobody actually earned
function buildInsights(stats: SuggestionStats, patterns?: PatternsResponse): ProductivityInsight[] {
  if (!stats.totalEntries) {
    return [{
      id: 'no-data',
      title: 'Nothing tracked yet',
      description: 'Log a few days of work and this page starts reporting on your own patterns.',
      type: 'tip',
      impact: 'low',
      category: 'time',
    }]
  }

  const out: ProductivityInsight[] = []
  const categories = topCategories(stats)

  if (stats.mostActiveDay && stats.mostActiveDay !== 'N/A') {
    const count = stats.dayDistribution?.[stats.mostActiveDay] ?? 0
    out.push({
      id: 'busiest-day',
      title: `${stats.mostActiveDay} is your busiest day`,
      description: `${count} of your ${stats.totalEntries} entries land on a ${stats.mostActiveDay}.`,
      type: 'tip',
      impact: 'medium',
      category: 'time',
    })
  }

  if (categories.length) {
    const top = categories[0]
    out.push({
      id: 'top-category',
      title: `Most of your time goes to ${top.name}`,
      description: `${top.name} accounts for ${top.percent}% of everything you have logged.`,
      type: 'suggestion',
      impact: top.percent > 60 ? 'high' : 'medium',
      category: 'focus',
    })
  }

  if (stats.avgHoursPerDay < TARGET_HOURS_PER_DAY) {
    out.push({
      id: 'thin-tracking',
      title: 'Tracking looks incomplete',
      description: `You average ${stats.avgHoursPerDay}h a working day. Under ${TARGET_HOURS_PER_DAY}h usually means entries are being missed rather than days being short.`,
      type: 'warning',
      impact: 'high',
      category: 'efficiency',
    })
  } else if (stats.avgHoursPerDay > 9) {
    out.push({
      id: 'long-days',
      title: 'Long days are adding up',
      description: `You average ${stats.avgHoursPerDay}h a working day across the last ${stats.weeksAnalyzed} weeks.`,
      type: 'warning',
      impact: 'high',
      category: 'health',
    })
  }

  if (stats.uniqueCategories > TOO_MANY_CATEGORIES) {
    out.push({
      id: 'fragmented',
      title: 'Time is spread thin',
      description: `${stats.uniqueCategories} different categories in ${stats.weeksAnalyzed} weeks. Merging the rare ones makes the reports easier to read.`,
      type: 'suggestion',
      impact: 'medium',
      category: 'focus',
    })
  }

  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const todayPattern = patterns?.patterns?.[todayName]?.[0]
  if (todayPattern?.suggestedStartTime) {
    out.push({
      id: 'usual-start',
      title: `You usually start ${todayPattern.category} around ${todayPattern.suggestedStartTime}`,
      description: `Based on ${todayPattern.occurrences} previous ${todayName}s.`,
      type: 'achievement',
      impact: 'low',
      category: 'time',
    })
  }

  return out
}

export function useProductivityInsights() {
  const { data: stats, isLoading, error } = useSWR('productivity-stats', fetchSuggestionStats, {
    revalidateOnFocus: false,
  })
  const { data: patterns } = useSWR('productivity-patterns', fetchWeeklyPatterns, {
    revalidateOnFocus: false,
  })

  return {
    stats,
    isLoading,
    error,
    insights: stats ? buildInsights(stats, patterns) : [],
    categories: stats ? topCategories(stats) : [],
  }
}
