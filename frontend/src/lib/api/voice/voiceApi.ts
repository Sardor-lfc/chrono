import { fetchGet, fetchDelete, fetchPost, fetchWithRetry } from '../fetchWithRetry';

const VOICE_API_BASE = process.env.NEXT_PUBLIC_VOICE_API_URL || 'http://localhost:8000';
// transcription lives in the Python service, but parsing and saving the entry
// go through the main Spring backend so they run against the user's real data
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface Transcription {
  key: string;
  filename: string;
  text: string;
  timestamp: string;
  size: number;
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

export interface ParsedTimeEntry {
  category: string;
  startTime: string;
  endTime: string;
  date: string;
  hours: number;
  matchedExisting: boolean;
  note?: string;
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

export async function interpretTranscript(transcript: string): Promise<ParsedTimeEntry> {
  return fetchPost<ParsedTimeEntry>(`${API_BASE}/api/voice/interpret`, { transcript });
}

export async function logTimeEntry(entry: ParsedTimeEntry): Promise<void> {
  await fetchPost(`${API_BASE}/api/voice/log`, entry);
}
