// Voice types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type { VoiceTranscription as Transcription } from '@/types/task';

export type { VoiceAnalytics } from '@/types/analytics';

export type { RecordingState } from '@/types/forms';

// Voice-specific types
export interface DeleteDialogState {
  open: boolean;
  transcription?: import('@/types/task').VoiceTranscription;
}

export interface CommandExample {
  icon: any;
  command: string;
  description: string;
  color: string;
}
