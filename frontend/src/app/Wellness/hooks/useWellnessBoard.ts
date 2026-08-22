import useSWR from 'swr'
import { fetchTeamWellness, WELLNESS_BOARD_KEY, type TeamWellnessBoard } from '@/lib/api/wellness/wellnessApi'

// scores only move when hours get logged so polling is pointless, but a manual refresh after
// loggng time has to get past the dedupng window
export function useWellnessBoard() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<TeamWellnessBoard>(
    WELLNESS_BOARD_KEY,
    fetchTeamWellness,
    { revalidateOnFocus: false, dedupingInterval: 10000 }
  )

  return {
    board: data,
    isLoading,
    isRefreshing: isValidating && !isLoading,
    error,
    refresh: () => mutate(),
  }
}
