import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_PRODUCTIVITY_DATA } from '../constants';
import { fetchAndProcessCalendarData } from '../utils/dataFetcher';
import { calculateWeeklyProductivityData, ProductivityData } from '../utils/productivityCalculator';

// hook for fetching productivity trends (focus vs unfocused time)
export function useProductivityData() {
  const [productivityData, setProductivityData] = useState<ProductivityData>(DEFAULT_PRODUCTIVITY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // fetch and calculate productivity data
  const loadProductivityData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const calendarData = await fetchAndProcessCalendarData();

      // calculate productivity data even if API returned empty - will show zeros
      const calculatedProductivityData = calculateWeeklyProductivityData(
        calendarData.activities || [],
        calendarData.clients || [],
        calendarData.projects || [],
        calendarData.tasks || [],
        calendarData.sessions || []
      );

      setProductivityData(calculatedProductivityData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load productivity data');
      // fallback to default so chart still renders
      setProductivityData(DEFAULT_PRODUCTIVITY_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  // load when component mounts
  useEffect(() => {
    loadProductivityData();
  }, [loadProductivityData]);

  // allow manual refetch
  const refetch = useCallback(() => {
    loadProductivityData();
  }, [loadProductivityData]);

  return {
    productivityData,
    loading,
    error,
    refetch,
  };
} 