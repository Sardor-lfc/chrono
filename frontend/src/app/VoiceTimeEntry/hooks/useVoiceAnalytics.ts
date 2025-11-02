import { useState, useEffect } from 'react';
import { VoiceAnalytics } from '../types';
import { API_ENDPOINTS } from '../constants';

interface UseVoiceAnalyticsReturn {
  analytics: VoiceAnalytics;
  loading: boolean;
  error: string | null;
}

const INITIAL_ANALYTICS: VoiceAnalytics = {
  commandsThisWeek: 0,
  totalCommands: 0,
  webmFiles: 0,
  txtFiles: 0,
  averageAccuracy: 0,
  avgProcessingTime: '0s',
  timeSaved: '0h',
  totalSize: 0
};

export const useVoiceAnalytics = (): UseVoiceAnalyticsReturn => {
  const [analytics, setAnalytics] = useState<VoiceAnalytics>(INITIAL_ANALYTICS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_ENDPOINTS.ANALYTICS);

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        if (data.error) {
          throw new Error(data.error);
        }

        setAnalytics(data.analytics);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch analytics';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return {
    analytics,
    loading,
    error,
  };
};
