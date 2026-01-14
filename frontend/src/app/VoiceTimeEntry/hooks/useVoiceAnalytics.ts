import { useState, useEffect } from 'react';
import { VoiceAnalytics } from '../types';
import { fetchVoiceAnalytics } from '@/lib/api/voice/voiceApi';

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
  totalSize: 0,
};

export const useVoiceAnalytics = (): UseVoiceAnalyticsReturn => {
  const [analytics, setAnalytics] = useState<VoiceAnalytics>(INITIAL_ANALYTICS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        const data = await fetchVoiceAnalytics();
        if (data) {
          setAnalytics(data);
          setError(null);
        } else {
          setError('Failed to fetch analytics');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch analytics');
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  return { analytics, loading, error };
};
