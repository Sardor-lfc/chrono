'use client';

import React, { useState } from 'react';
import VoiceHeader from './components/VoiceHeader';
import VoiceRecordingInterface from './components/VoiceRecordingInterface';
import CommandExamples from './components/CommandExamples';
import VoiceCommandHistory from './components/VoiceCommandHistory';
import VoiceAnalytics from './components/VoiceAnalytics';
import ParsedEntryCard from './components/ParsedEntryCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useVoiceRecording } from './hooks/useVoiceRecording';
import { useTranscriptions } from './hooks/useTranscriptions';
import { DeleteDialogState } from './types';
import { useTheme } from '@/contexts/ThemeContext';
import { PageLayout } from '@/components/layout';
import { toast } from 'sonner';

const VoiceTimeEntryPage = () => {
  const { themeColors } = useTheme();

  const {
    transcriptions,
    loading: loadingSaved,
    deletingItems,
    refreshTranscriptions,
    deleteTranscription,
  } = useTranscriptions();

  // Use custom hooks for cleaner state management
  const {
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
  } = useVoiceRecording(refreshTranscriptions);

  const [deleteDialog, setDeleteDialog] = useState<DeleteDialogState>({ open: false });

  // Handler to clear transcript and start fresh
  const handleNewRecording = () => {
    clearError();
  };

  const handleConfirmEntry = async () => {
    const saved = await confirmEntry();
    if (saved) toast.success('Time entry logged');
  };

  return (
    <PageLayout>
      <div className="space-y-4 sm:space-y-6 md:space-y-8">

        <VoiceHeader />

        <VoiceAnalytics />

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 rounded-lg border-2" style={{
            backgroundColor: `${themeColors.accent}10`,
            borderColor: themeColors.accent
          }}>
            <div className="flex items-center">
              <svg className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: themeColors.accent }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span className="font-medium" style={{ color: themeColors.primary }}>Error: {error}</span>
            </div>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="mb-6 p-4 rounded-lg border-2" style={{
            backgroundColor: `${themeColors.primary}10`,
            borderColor: themeColors.primary
          }}>
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 mr-3" style={{ borderColor: themeColors.primary }}></div>
              <span className="font-medium" style={{ color: themeColors.primary }}>Transcribing audio, please wait...</span>
            </div>
          </div>
        )}

        <VoiceRecordingInterface
          isRecording={isRecording}
          recordingDuration={recordingDuration}
          isProcessing={isProcessing}
          currentTranscript={currentTranscript}
          onToggleRecording={toggleRecording}
          onStartRecording={startRecording}
          onStopRecording={stopRecording}
          onNewRecording={handleNewRecording}
        />

        {isInterpreting && (
          <div className="flex items-center justify-center gap-2 text-sm" style={{ color: themeColors.secondary }}>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2" style={{ borderColor: themeColors.primary }} />
            Reading that into a time entry...
          </div>
        )}

        {parsedEntry && !isInterpreting && (
          <ParsedEntryCard
            entry={parsedEntry}
            isSaving={isSaving}
            onConfirm={handleConfirmEntry}
            onDiscard={discardEntry}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          <CommandExamples />

          <VoiceCommandHistory
            transcriptions={transcriptions}
            loadingSaved={loadingSaved}
            deletingItems={deletingItems}
            onDeleteTranscription={(transcription) => setDeleteDialog({ open: true, transcription })}
          />
        </div>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialog.open}
          onOpenChange={(open) => setDeleteDialog({ open, transcription: deleteDialog.transcription })}
        >
          <DialogContent style={{ backgroundColor: themeColors.background, borderColor: themeColors.primary }}>
            <DialogHeader>
              <DialogTitle>
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: themeColors.accent }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span style={{ color: themeColors.primary }}>Delete Transcription</span>
                </div>
              </DialogTitle>
              <DialogDescription style={{ color: themeColors.secondary }}>
                Are you sure you want to delete the transcription "{deleteDialog.transcription?.filename}"?
                This will permanently remove both the audio file and transcription from your storage. This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDeleteDialog({ open: false })}
                className="mt-3 sm:mt-0"
                style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  if (deleteDialog.transcription) {
                    await deleteTranscription(deleteDialog.transcription.filename);
                    setDeleteDialog({ open: false });
                  }
                }}
                style={{ backgroundColor: themeColors.accent, color: 'white' }}
                className="hover:opacity-90"
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
       
      </div>
    </PageLayout>
  );
};

export default VoiceTimeEntryPage; 