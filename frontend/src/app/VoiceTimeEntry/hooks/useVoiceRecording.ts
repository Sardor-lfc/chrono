import { useState, useRef, useCallback, useEffect } from 'react';
import { API_ENDPOINTS, INITIAL_DURATION, TIMER_INTERVAL } from '../constants';
import { formatDuration } from '../utils';

interface UseVoiceRecordingReturn {
  isRecording: boolean;
  isProcessing: boolean;
  currentTranscript: string;
  recordingDuration: string;
  error: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  toggleRecording: () => void;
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

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const secondsRef = useRef<number>(0);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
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

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        setRecordingDuration(INITIAL_DURATION);
        secondsRef.current = 0;

        stream.getTracks().forEach(track => track.stop());

        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioChunksRef.current = [];

        const formData = new FormData();
        formData.append('file', blob, 'recording.webm');

        setIsProcessing(true);
        try {
          const response = await fetch(API_ENDPOINTS.TRANSCRIBE, {
            method: 'POST',
            body: formData,
          });

          if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
          }

          const data = await response.json();
          if (data.error) {
            throw new Error(data.error);
          }

          setCurrentTranscript(data.transcription);
          setError(null);

          if (onTranscriptionComplete) {
            onTranscriptionComplete();
          }
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to transcribe audio';
          setError(errorMessage);
        } finally {
          setIsProcessing(false);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      timerRef.current = setInterval(updateDuration, TIMER_INTERVAL);
      setIsRecording(true);
    } catch (err) {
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

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isRecording,
    isProcessing,
    currentTranscript,
    recordingDuration,
    error,
    startRecording,
    stopRecording,
    toggleRecording,
    clearError,
  };
};
