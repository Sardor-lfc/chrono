import { useState, useRef, useCallback, useEffect } from 'react';
import { INITIAL_DURATION, TIMER_INTERVAL } from '../constants';
import { formatDuration } from '../utils';
import {
  transcribeAudio,
  interpretTranscript,
  logTimeEntry,
  ParsedTimeEntry,
} from '@/lib/api/voice/voiceApi';

interface UseVoiceRecordingReturn {
  isRecording: boolean;
  isProcessing: boolean;
  currentTranscript: string;
  recordingDuration: string;
  error: string | null;
  parsedEntry: ParsedTimeEntry | null;
  isInterpreting: boolean;
  isSaving: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  toggleRecording: () => void;
  confirmEntry: () => Promise<boolean>;
  discardEntry: () => void;
  clearError: () => void;
}

export const useVoiceRecording = (
  onTranscriptionComplete?: () => void
): UseVoiceRecordingReturn => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [recordingDuration, setRecordingDuration] = useState(INITIAL_DURATION);
  const [error, setError] = useState<string | null>(null);
  const [parsedEntry, setParsedEntry] = useState<ParsedTimeEntry | null>(null);
  const [isInterpreting, setIsInterpreting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const secondsRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const updateDuration = useCallback(() => {
    secondsRef.current += 1;
    setRecordingDuration(formatDuration(secondsRef.current));
  }, []);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      setCurrentTranscript('');
      setParsedEntry(null);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = event => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setRecordingDuration(INITIAL_DURATION);
        secondsRef.current = 0;

        stream.getTracks().forEach(track => track.stop());

        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioChunksRef.current = [];

        setIsProcessing(true);
        try {
          const transcription = await transcribeAudio(blob);
          setCurrentTranscript(transcription);
          setError(null);
          onTranscriptionComplete?.();

          setIsInterpreting(true);
          try {
            setParsedEntry(await interpretTranscript(transcription));
          } catch {
            // transcription still worked, the user just won't get a parsed entry
            setParsedEntry(null);
          } finally {
            setIsInterpreting(false);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to transcribe audio');
        } finally {
          setIsProcessing(false);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      timerRef.current = setInterval(updateDuration, TIMER_INTERVAL);
      setIsRecording(true);
    } catch {
      setError('Failed to access microphone. Please check permissions.');
    }
  }, [updateDuration, onTranscriptionComplete]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
  }, []);

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  const confirmEntry = useCallback(async (): Promise<boolean> => {
    if (!parsedEntry) return false;
    setIsSaving(true);
    try {
      await logTimeEntry(parsedEntry);
      setParsedEntry(null);
      setCurrentTranscript('');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save time entry');
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [parsedEntry]);

  const discardEntry = useCallback(() => setParsedEntry(null), []);

  const clearError = useCallback(() => setError(null), []);

  return {
    isRecording,
    isProcessing,
    currentTranscript,
    recordingDuration,
    error,
    parsedEntry,
    isInterpreting,
    isSaving,
    startRecording,
    stopRecording,
    toggleRecording,
    confirmEntry,
    discardEntry,
    clearError,
  };
};
