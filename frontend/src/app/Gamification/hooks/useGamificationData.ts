"use client"

import useSWR from 'swr'
import { fetcher } from '@/lib/swr-config'
import { Achievement, Challenge, UserStats } from '../types'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

const buildUrl = (path: string, email: string) =>
  `${BASE_URL}/${path}?email=${encodeURIComponent(email)}`

export const useGamificationData = (email?: string) => {
  const shouldFetch = Boolean(email)

  const {
    data: stats,
    error: statsError,
    isLoading: statsLoading,
    mutate: mutateStats,
  } = useSWR<UserStats>(
    shouldFetch ? buildUrl('user-stats', email!) : null,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 60000 }
  )

  const {
    data: achievements,
    error: achievementsError,
    isLoading: achievementsLoading,
    mutate: mutateAchievements,
  } = useSWR<Achievement[]>(
    shouldFetch ? buildUrl('achievements', email!) : null,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 90000 }
  )

  const {
    data: challenges,
    error: challengesError,
    isLoading: challengesLoading,
    mutate: mutateChallenges,
  } = useSWR<Challenge[]>(
    shouldFetch ? buildUrl('challenges', email!) : null,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 90000 }
  )

  return {
    stats,
    statsError,
    statsLoading: shouldFetch && statsLoading && !stats,
    achievements,
    achievementsError,
    achievementsLoading: shouldFetch && achievementsLoading && !achievements,
    challenges,
    challengesError,
    challengesLoading: shouldFetch && challengesLoading && !challenges,
    refreshAll: async () => {
      await Promise.all([
        mutateStats(),
        mutateAchievements(),
        mutateChallenges(),
      ])
    },
  }
}

