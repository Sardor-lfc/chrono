import { useState, useEffect } from 'react';
import { fetchAndProcessCalendarData, getDefaultProductivityData } from '../utils/dataFetcher';
import { calculateWeeklyProductivityData, ProductivityData } from '../utils/productivityCalculator';

export function useProductivityData() {
  const [productivityData, setProductivityData] = useState<ProductivityData>(
    getDefaultProductivityData()
  );
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProductivityData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const calendarData = await fetchAndProcessCalendarData();
      
      const calculatedProductivityData = calculateWeeklyProductivityData(
        calendarData.activities,
        calendarData.clients,
        calendarData.projects,
        calendarData.tasks,
        calendarData.sessions
      );
      
      setProductivityData(calculatedProductivityData);
      
    } catch (err) {
      console.error('Error loading productivity data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load productivity data');
      setProductivityData(getDefaultProductivityData());
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    loadProductivityData();
  };

  useEffect(() => {
    loadProductivityData();
  }, []);

  return {
    productivityData,
    loading,
    error,
    refetch
  };
} 