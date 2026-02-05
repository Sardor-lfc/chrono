import type { Achievement, Challenge, LeaderboardEntry, UserStats } from '@/types'
import { fetchWithRetry } from '../fetchWithRetry'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

export async function fetchUserStats(): Promise<UserStats> {
  return fetchWithRetry<UserStats>(
    `${BASE_URL}/user-stats`,
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchAchievements(): Promise<Achievement[]> {
  return fetchWithRetry<Achievement[]>(
    `${BASE_URL}/achievements`,
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchChallenges(): Promise<Challenge[]> {
  return fetchWithRetry<Challenge[]>(
    `${BASE_URL}/challenges`,
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  return fetchWithRetry<LeaderboardEntry[]>(
    `${BASE_URL}/leaderboard`,
    { method: 'GET', credentials: 'include' }
  )
}
