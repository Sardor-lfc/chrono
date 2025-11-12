import { Achievement, Challenge, LeaderboardEntry, UserStats } from '@/app/Gamification/types'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

const buildQuery = (path: string, email: string) =>
  `${BASE_URL}/${path}?email=${encodeURIComponent(email)}`

export async function fetchUserStats(email: string): Promise<UserStats> {
  const response = await fetch(buildQuery('user-stats', email), { credentials: 'include' })
  if (!response.ok) {
    throw new Error(`Unable to load user stats (${response.status})`)
  }
  return response.json()
}

export async function fetchAchievements(email: string): Promise<Achievement[]> {
  const response = await fetch(buildQuery('achievements', email), { credentials: 'include' })
  if (!response.ok) {
    throw new Error(`Unable to load achievements (${response.status})`)
  }
  return response.json()
}

export async function fetchChallenges(email: string): Promise<Challenge[]> {
  const response = await fetch(buildQuery('challenges', email), { credentials: 'include' })
  if (!response.ok) {
    throw new Error(`Unable to load challenges (${response.status})`)
  }
  return response.json()
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  const response = await fetch(`${BASE_URL}/leaderboard`, { credentials: 'include' })
  if (!response.ok) {
    throw new Error(`Unable to load leaderboard (${response.status})`)
  }
  return response.json()
}

