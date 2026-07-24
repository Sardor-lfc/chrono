import { useState, useEffect, useCallback } from 'react';
import { Transcription } from '../types';
import {
  fetchTranscriptions as apiFetchTranscriptions,
  deleteTranscription as apiDeleteTranscription,
} from '@/lib/api/voice/voiceApi';
import { cacheGet, cacheSet, cacheIsStale } from '@/lib/cache';

const CACHE_KEY = 'voice:transcriptions';

interface UseTranscriptionsReturn {
  transcriptions: Transcription[];
  loading: boolean;
  error: string | null;
  deletingItems: Set<string>;
  refreshTranscriptions: () => Promise<void>;
  deleteTranscription: (filename: string) => Promise<void>;
}

export const useTranscriptions = (): UseTranscriptionsReturn => {
  const cached = cacheGet<Transcription[]>(CACHE_KEY);

  const [transcriptions, setTranscriptions] = useState<Transcription[]>(cached ?? []);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);
  const [deletingItems, setDeletingItems] = useState<Set<string>>(new Set());

  const fetchData = useCallback(async () => {
    setLoading(cacheGet<Transcription[]>(CACHE_KEY) === undefined);
    try {
      const data = await apiFetchTranscriptions();
      setTranscriptions(data);
      cacheSet(CACHE_KEY, data);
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
      cacheSet(CACHE_KEY, data);
    } catch {
      // silent fail for refresh
    }
  }, []);

  const deleteTranscription = useCallback(async (filename: string) => {
    // pull it out of the list straight away, put it back if the delete fails
    const snapshot = cacheGet<Transcription[]>(CACHE_KEY);
    setDeletingItems(prev => new Set([...prev, filename]));
    setTranscriptions(prev => {
      const next = prev.filter(t => t.filename !== filename);
      cacheSet(CACHE_KEY, next);
      return next;
    });

    try {
      const success = await apiDeleteTranscription(filename);
      if (!success) {
        setError('Failed to delete transcription');
        if (snapshot) {
          setTranscriptions(snapshot);
          cacheSet(CACHE_KEY, snapshot);
        }
      }
    } catch {
      setError('Failed to delete transcription');
      if (snapshot) {
        setTranscriptions(snapshot);
        cacheSet(CACHE_KEY, snapshot);
      }
    } finally {
      setDeletingItems(prev => {
        const next = new Set(prev);
        next.delete(filename);
        return next;
      });
    }
  }, []);

  useEffect(() => {
    if (cacheIsStale(CACHE_KEY)) {
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
