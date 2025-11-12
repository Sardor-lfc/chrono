"use client"

import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import { fetcher } from '@/lib/swr-config'
import { LeaderboardEntry } from '../types'

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/gamification`

export const useLeaderboardStream = () => {
  const { data, error, isLoading } = useSWR<LeaderboardEntry[]>(
    `${BASE_URL}/leaderboard`,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 0 }
  )

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])

  useEffect(() => {
    if (data) {
      setLeaderboard(data)
    }
  }, [data])

  useEffect(() => {
    const streamUrl = `${BASE_URL}/leaderboard/stream`
    const eventSource = new EventSource(streamUrl)

    const handleMessage = (event: MessageEvent<string>) => {
      try {
        const payload = JSON.parse(event.data) as LeaderboardEntry[]
        setLeaderboard(payload)
      } catch (err) {
        console.error('Failed to parse leaderboard event payload', err)
      }
    }

    eventSource.addEventListener('leaderboard', handleMessage)
    eventSource.onerror = () => {
      eventSource.close()
    }

    return () => {
      eventSource.removeEventListener('leaderboard', handleMessage)
      eventSource.close()
    }
  }, [])

  return useMemo(() => ({
    leaderboard,
    loading: isLoading && leaderboard.length === 0,
    error,
  }), [leaderboard, isLoading, error])
}

