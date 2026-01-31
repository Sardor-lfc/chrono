import { fetchGet, fetchDelete, fetchWithRetry } from '../fetchWithRetry';

const VOICE_API_BASE = process.env.NEXT_PUBLIC_VOICE_API_URL || 'http://localhost:8000';

export interface Transcription {
  filename: string;
  text: string;
  timestamp: string;
}

export interface VoiceAnalytics {
  commandsThisWeek: number;
  totalCommands: number;
  webmFiles: number;
  txtFiles: number;
  averageAccuracy: number;
  avgProcessingTime: string;
  timeSaved: string;
  totalSize: number;
}

interface TranscriptionsResponse {
  transcriptions: Transcription[];
}

interface AnalyticsResponse {
  analytics: VoiceAnalytics;
}

interface TranscribeResponse {
  transcription: string;
  error?: string;
}

export async function fetchTranscriptions(): Promise<Transcription[]> {
  try {
    const data = await fetchGet<TranscriptionsResponse>(`${VOICE_API_BASE}/transcriptions`);
    return data.transcriptions || [];
  } catch {
    return [];
  }
}

export async function deleteTranscription(filename: string): Promise<boolean> {
  try {
    await fetchDelete<void>(`${VOICE_API_BASE}/transcriptions/${filename}`);
    return true;
  } catch {
    return false;
  }
}

export async function fetchVoiceAnalytics(): Promise<VoiceAnalytics | null> {
  try {
    const data = await fetchGet<AnalyticsResponse>(`${VOICE_API_BASE}/analytics`);
    return data.analytics;
  } catch {
    return null;
  }
}

export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const formData = new FormData();
  formData.append('file', audioBlob, 'recording.webm');

  const response = await fetch(`${VOICE_API_BASE}/transcribe`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Transcription failed: ${response.status}`);
  }

  const data: TranscribeResponse = await response.json();
  if (data.error) {
    throw new Error(data.error);
  }

  return data.transcription;
}
