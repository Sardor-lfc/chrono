'use client';

import React, { useEffect, useState, useRef } from 'react';
import VoiceHeader from './components/VoiceHeader';
import VoiceRecordingInterface from './components/VoiceRecordingInterface';
import QuickCommands from './components/QuickCommands';
import VoiceCommandHistory from './components/VoiceCommandHistory';
import VoiceAnalytics from './components/VoiceAnalytics';
import VoiceTips from './components/VoiceTips';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// Mock data for components that don't use real data yet
const quickCommands = [
  "Log 1 hour on current project",
  "Start timer for client meeting",
  "Add 30 minutes to documentation",
  "Track break time for 15 minutes",
  "Log 2 hours for code review",
  "Add travel time 45 minutes"
];

const voiceSettings = {
  language: "English (US)",
  sensitivity: 75,
  autoSubmit: true,
  confidenceThreshold: 80
};

const voiceAnalytics = {
  commandsThisWeek: 127,
  averageAccuracy: 94,
  avgProcessingTime: '2.3s',
  timeSaved: '18h'
};

const VoiceTimeEntryPage = () => {
  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [recordingDuration, setRecordingDuration] = useState('00:00');
  const [error, setError] = useState<string | null>(null);
  const [savedTranscriptions, setSavedTranscriptions] = useState<any[]>([]);
  const [deletingItems, setDeletingItems] = useState<Set<string>>(new Set());
  const [loadingSaved, setLoadingSaved] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean
    transcription?: any
  }>({ open: false });

  // Recording refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const secondsRef = useRef<number>(0);

  // Fetch saved transcriptions on component mount
  useEffect(() => {
    const fetchSavedTranscriptions = async () => {
      setLoadingSaved(true);
      try {
        const response = await fetch("http://localhost:8000/transcriptions");
        if (response.ok) {
          const data = await response.json();
          if (data.transcriptions) {
            setSavedTranscriptions(data.transcriptions);
          }
        } else {
          console.error("Failed to fetch transcriptions:", response.status);
        }
      } catch (err) {
        console.error("Failed to fetch transcriptions:", err);
      } finally {
        setLoadingSaved(false);
      }
    };

    fetchSavedTranscriptions();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Function to refresh saved transcriptions
  const refreshSavedTranscriptions = async () => {
    try {
      const response = await fetch("http://localhost:8000/transcriptions");
      if (response.ok) {
        const data = await response.json();
        if (data.transcriptions) {
          setSavedTranscriptions(data.transcriptions);
        }
      }
    } catch (err) {
      console.error("Failed to refresh transcriptions:", err);
    }
  };

  // Delete transcription function with confirmation dialog
  const deleteTranscription = async (filename: string) => {
    setDeletingItems(prev => new Set([...prev, filename]));

    try {
      const response = await fetch(`http://localhost:8000/transcriptions/${filename}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setSavedTranscriptions(prev => 
          prev.filter(t => t.filename !== filename)
        );
        console.log(`Deleted transcription: ${filename}`);
      } else {
        console.error("Failed to delete transcription:", response.status);
        setError(`Failed to delete transcription: ${response.status}`);
      }
    } catch (err) {
      console.error("Failed to delete transcription:", err);
      setError("Failed to delete transcription");
    } finally {
      setDeletingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(filename);
        return newSet;
      });
    }
  };

  // Timer logic
  const updateDuration = () => {
    secondsRef.current += 1;
    const minutes = Math.floor(secondsRef.current / 60).toString().padStart(2, '0');
    const seconds = (secondsRef.current % 60).toString().padStart(2, '0');
    setRecordingDuration(`${minutes}:${seconds}`);
  };

  const startRecording = async () => {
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
        setRecordingDuration('00:00');
        secondsRef.current = 0;

        stream.getTracks().forEach(track => track.stop());

        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioChunksRef.current = [];

        const formData = new FormData();
        formData.append('file', blob, 'recording.webm');

        setIsProcessing(true);
        try {
          const response = await fetch('http://localhost:8000/transcribe', {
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
          refreshSavedTranscriptions();

        } catch (error) {
          console.error('Transcription failed:', error);
          setError(error instanceof Error ? error.message : 'Failed to transcribe audio');
        } finally {
          setIsProcessing(false);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      timerRef.current = setInterval(updateDuration, 1000);
      setIsRecording(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
      setError('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <VoiceHeader voiceSettings={voiceSettings} />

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
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <QuickCommands
            quickCommands={quickCommands}
            onCommandClick={setCurrentTranscript}
          />

          <VoiceCommandHistory 
            transcriptions={savedTranscriptions}
            loadingSaved={loadingSaved}
            deletingItems={deletingItems}
            onDeleteTranscription={(transcription) => setDeleteDialog({ open: true, transcription })}
          />
        </div>

        <VoiceAnalytics analytics={voiceAnalytics} />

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

        <VoiceTips />
       
      </div>
    </div>
  );
};

export default VoiceTimeEntryPage; 