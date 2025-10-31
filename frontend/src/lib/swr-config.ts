import { SWRConfiguration } from 'swr'

/**
 * Default fetcher function for SWR
 * Handles API calls and error responses
 */
export const fetcher = async (url: string) => {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const error = new Error('An error occurred while fetching the data.')
    throw error
  }

  return response.json()
}

export const swrConfig: SWRConfiguration = {
  fetcher,
  dedupingInterval: 2000, // 2 seconds - deduplicates requests
  revalidateOnFocus: false, // Don't refetch on tab focus (big performance win)
  revalidateOnReconnect: true, // Refetch when internet comes back
  errorRetryCount: 3,
  errorRetryInterval: 5000,
  focusThrottleInterval: 5000,
  // Cache data for 60 seconds before considering it stale
  refreshInterval: 0, // Don't auto-refresh, only on demand
  shouldRetryOnError: true,
}

/**
 * Cache keys for consistent API endpoints
 * Added paginated=false param to maintain backward compatibility with backend
 */
export const API_KEYS = {
  CLIENTS: `${process.env.NEXT_PUBLIC_API_URL}/api/clients?paginated=false`,
  PROJECTS: `${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`,
  TEAM_MEMBERS: `${process.env.NEXT_PUBLIC_API_URL}/api/team-members?paginated=false`,
  TASKS: `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`,
  ACTIVITIES: `${process.env.NEXT_PUBLIC_API_URL}/api/activities`,
  VOICE_TRANSCRIPTIONS: `${process.env.NEXT_PUBLIC_TRANSCRIPTION_SERVICE_URL}/voice-transcriptions`,
}
