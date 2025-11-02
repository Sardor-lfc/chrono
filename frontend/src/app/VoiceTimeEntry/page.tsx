'use client';

import React, { useState } from 'react';
import VoiceHeader from './components/VoiceHeader';
import VoiceRecordingInterface from './components/VoiceRecordingInterface';
import CommandExamples from './components/CommandExamples';
import VoiceCommandHistory from './components/VoiceCommandHistory';
import VoiceAnalytics from './components/VoiceAnalytics';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useVoiceRecording } from './hooks/useVoiceRecording';
import { useTranscriptions } from './hooks/useTranscriptions';
import { DeleteDialogState } from './types';

const VoiceTimeEntryPage = () => {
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
    startRecording,
    stopRecording,
    toggleRecording,
    clearError,
  } = useVoiceRecording(refreshTranscriptions);

  const [deleteDialog, setDeleteDialog] = useState<DeleteDialogState>({ open: false });

  // Handler to clear transcript and start fresh
  const handleNewRecording = () => {
    clearError();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <VoiceHeader />

        <VoiceAnalytics />

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <svg className="h-6 w-6 text-red-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span className="text-red-800 font-medium">Error: {error}</span>
            </div>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-3"></div>
              <span className="text-blue-800 font-medium">Transcribing audio, please wait...</span>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete Transcription
                </div>
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to delete the transcription "{deleteDialog.transcription?.filename}"? 
                This will permanently remove both the audio file and transcription from your storage. This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setDeleteDialog({ open: false })}
                className="mt-3 sm:mt-0"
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
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
       
      </div>
    </div>
  );
};

export default VoiceTimeEntryPage; 