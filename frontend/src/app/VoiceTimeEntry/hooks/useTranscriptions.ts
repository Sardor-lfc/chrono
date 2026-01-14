import { useState, useEffect, useCallback } from 'react';
import { Transcription } from '../types';
import {
  fetchTranscriptions as apiFetchTranscriptions,
  deleteTranscription as apiDeleteTranscription,
} from '@/lib/api/voice/voiceApi';

interface UseTranscriptionsReturn {
  transcriptions: Transcription[];
  loading: boolean;
  error: string | null;
  deletingItems: Set<string>;
  refreshTranscriptions: () => Promise<void>;
  deleteTranscription: (filename: string) => Promise<void>;
}

export const useTranscriptions = (): UseTranscriptionsReturn => {
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingItems, setDeletingItems] = useState<Set<string>>(new Set());

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetchTranscriptions();
      setTranscriptions(data);
      setError(null);
    } catch {
      setError('Failed to fetch transcriptions');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshTranscriptions = useCallback(async () => {
    try {
      const data = await apiFetchTranscriptions();
      setTranscriptions(data);
    } catch {
      // silent fail for refresh
    }
  }, []);

  const deleteTranscription = useCallback(async (filename: string) => {
    setDeletingItems(prev => new Set([...prev, filename]));

    try {
      const success = await apiDeleteTranscription(filename);
      if (success) {
        setTranscriptions(prev => prev.filter(t => t.filename !== filename));
      } else {
        setError('Failed to delete transcription');
      }
    } catch {
      setError('Failed to delete transcription');
    } finally {
      setDeletingItems(prev => {
        const next = new Set(prev);
        next.delete(filename);
        return next;
      });
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    transcriptions,
    loading,
    error,
    deletingItems,
    refreshTranscriptions,
    deleteTranscription,
  };
};
