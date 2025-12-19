// 
// GAMIFICATION API FUNCTIONS
// 

import { Achievement, Challenge, LeaderboardEntry, UserStats } from '@/app/Gamification/types'
import { fetchWithRetry } from '../fetchWithRetry'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

const buildQuery = (path: string, email: string) =>
  `${BASE_URL}/${path}?email=${encodeURIComponent(email)}`

export async function fetchUserStats(email: string): Promise<UserStats> {
  return fetchWithRetry<UserStats>(
    buildQuery('user-stats', email),
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchAchievements(email: string): Promise<Achievement[]> {
  return fetchWithRetry<Achievement[]>(
    buildQuery('achievements', email),
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchChallenges(email: string): Promise<Challenge[]> {
  return fetchWithRetry<Challenge[]>(
    buildQuery('challenges', email),
    { method: 'GET', credentials: 'include' }
  )
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  return fetchWithRetry<LeaderboardEntry[]>(
    `${BASE_URL}/leaderboard`,
    { method: 'GET', credentials: 'include' }
  )
}
