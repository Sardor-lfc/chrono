import { useState, useEffect, useCallback } from 'react';
import { Transcription } from '../types';
import { API_ENDPOINTS } from '../constants';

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

  const fetchTranscriptions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.TRANSCRIPTIONS);
      if (response.ok) {
        const data = await response.json();
        if (data.transcriptions) {
          setTranscriptions(data.transcriptions);
        }
        setError(null);
      } else {
        setError(`Failed to fetch transcriptions: ${response.status}`);
      }
    } catch (err) {
      setError('Failed to fetch transcriptions');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshTranscriptions = useCallback(async () => {
    try {
      const response = await fetch(API_ENDPOINTS.TRANSCRIPTIONS);
      if (response.ok) {
        const data = await response.json();
        if (data.transcriptions) {
          setTranscriptions(data.transcriptions);
        }
      }
    } catch (err) {
      // Silent fail for refresh
    }
  }, []);

  const deleteTranscription = useCallback(async (filename: string) => {
    setDeletingItems(prev => new Set(Array.from(prev).concat(filename)));

    try {
      const response = await fetch(`${API_ENDPOINTS.TRANSCRIPTIONS}/${filename}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setTranscriptions(prev => prev.filter(t => t.filename !== filename));
      } else {
        setError(`Failed to delete transcription: ${response.status}`);
      }
    } catch (err) {
      setError('Failed to delete transcription');
    } finally {
      setDeletingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(filename);
        return newSet;
      });
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchTranscriptions();
  }, [fetchTranscriptions]);

  return {
    transcriptions,
    loading,
    error,
    deletingItems,
    refreshTranscriptions,
    deleteTranscription,
  };
};
