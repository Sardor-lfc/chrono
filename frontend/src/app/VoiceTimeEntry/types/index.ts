// Types for voice recording and transcription

export interface Transcription {
  filename: string;
  key: string;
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

export interface DeleteDialogState {
  open: boolean;
  transcription?: Transcription;
}

export interface RecordingState {
  isRecording: boolean;
  isProcessing: boolean;
  currentTranscript: string;
  recordingDuration: string;
  error: string | null;
}

export interface CommandExample {
  icon: any;
  command: string;
  description: string;
  color: string;
}
