import { useState, useEffect, useCallback } from 'react';
import { calculateWeeklyData } from '@/app/Home/lib';
import { DEFAULT_WEEKLY_DATA } from '../constants';
import { fetchAndProcessCalendarData } from '../utils/dataFetcher';
import { WeeklyData } from '../types';

// custom hook for getting weekly progress data
export function useWeeklyData() {
  const [weeklyData, setWeeklyData] = useState<WeeklyData>(DEFAULT_WEEKLY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // grab the data from backend and process it
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const calendarData = await fetchAndProcessCalendarData();

      // calculate weekly data even if API returned empty - will show zeros
      const calculatedWeeklyData = calculateWeeklyData(
        calendarData.activities || [],
        calendarData.clients || [],
        calendarData.projects || [],
        calendarData.tasks || [],
        calendarData.sessions || []
      );

      setWeeklyData(calculatedWeeklyData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weekly data');
      // fallback to default so chart still renders
      setWeeklyData(DEFAULT_WEEKLY_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  // fetch on component mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // let components manually refresh if needed
  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    weeklyData,
    loading,
    error,
    refetch,
  };
} 