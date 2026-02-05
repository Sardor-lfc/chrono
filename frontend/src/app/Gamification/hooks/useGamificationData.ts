"use client"

import useSWR from 'swr'
import { fetcher } from '@/lib/swr-config'
import { Achievement, Challenge, UserStats } from '../types'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

export const useGamificationData = (email?: string) => {
  // we still need to know if the user is logged in before we fetch,
  // but the backend gets the actual email from the JWT token now
  const shouldFetch = Boolean(email)

  const {
    data: stats,
    error: statsError,
    isLoading: statsLoading,
    mutate: mutateStats,
  } = useSWR<UserStats>(
    shouldFetch ? `${BASE_URL}/user-stats` : null,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 60000 }
  )

  const {
    data: achievements,
    error: achievementsError,
    isLoading: achievementsLoading,
    mutate: mutateAchievements,
  } = useSWR<Achievement[]>(
    shouldFetch ? `${BASE_URL}/achievements` : null,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 90000 }
  )

  const {
    data: challenges,
    error: challengesError,
    isLoading: challengesLoading,
    mutate: mutateChallenges,
  } = useSWR<Challenge[]>(
    shouldFetch ? `${BASE_URL}/challenges` : null,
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
