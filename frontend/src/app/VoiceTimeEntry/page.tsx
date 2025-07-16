'use client';

import React, { useEffect, useState, useRef } from 'react';
import { recentCommands } from './data/mockVoiceCommands';
import { quickCommands } from './data/mockQuickCommands';
import { voiceSettings } from './data/mockVoiceSettings';
import { voiceAnalytics } from './data/mockVoiceAnalytics';
import VoiceHeader from './components/VoiceHeader';
import VoiceRecordingInterface from './components/VoiceRecordingInterface';
import QuickCommands from './components/QuickCommands';
import VoiceCommandHistory from './components/VoiceCommandHistory';
import VoiceAnalytics from './components/VoiceAnalytics';
import VoiceTips from './components/VoiceTips';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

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
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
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
    // Add to deleting items for loading state
    setDeletingItems(prev => new Set([...prev, filename]));

    try {
      const response = await fetch(`http://localhost:8000/transcriptions/${filename}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        // Remove from local state immediately for better UX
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
      // Remove from deleting items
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
        // Clean up timer and reset duration
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        setRecordingDuration('00:00');
        secondsRef.current = 0;

        // Stop all tracks to free up microphone
        stream.getTracks().forEach(track => track.stop());

        // Create blob from recorded chunks
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        audioChunksRef.current = [];

        // Send to backend for transcription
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
          
          // Refresh saved transcriptions to show the new one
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

  const handleStartRecording = () => {
    startRecording();
  };

  const handleStopRecording = () => {
    stopRecording();
  };

  const handleCommandClick = (command: string) => {
    setCurrentTranscript(command);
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

        {/* Recording Duration Display */}
        {isRecording && (
          <div className="text-center mb-4">
            <div className="text-2xl font-mono text-gray-700 mb-2">
              {recordingDuration}
            </div>
            <p className="text-sm text-gray-500">Recording in progress...</p>
          </div>
        )}

        <VoiceRecordingInterface
          isRecording={isRecording}
          recordingDuration={recordingDuration}
          isProcessing={isProcessing}
          currentTranscript={currentTranscript}
          onToggleRecording={toggleRecording}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <QuickCommands
            quickCommands={quickCommands}
            onCommandClick={handleCommandClick}
          />

          <VoiceCommandHistory recentCommands={recentCommands} />
        </div>

        <VoiceAnalytics analytics={voiceAnalytics} />

        {/* Saved Transcriptions Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Saved Transcriptions
          </h2>
          
          {loadingSaved ? (
            <div className="flex items-center justify-center p-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>
              <span className="text-gray-600">Loading saved transcriptions...</span>
            </div>
          ) : savedTranscriptions.length > 0 ? (
            <div className="space-y-4">
              {savedTranscriptions.map((transcription, index) => (
                <div key={transcription.key} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Recording {transcription.filename}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(transcription.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      {Math.round(transcription.size / 1024)} KB
                    </span>
                  </div>
                  
                  <div className="bg-gray-50 rounded-md p-4">
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {transcription.text}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-end mt-4 space-x-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(transcription.text);
                        // You could add a toast notification here
                      }}
                      className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
                    >
                      Copy
                    </button>
                    <button
                      onClick={() => {
                        const blob = new Blob([transcription.text], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${transcription.filename}.txt`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="px-3 py-1 text-sm text-green-600 hover:text-green-800 hover:bg-green-50 rounded-md transition-colors"
                    >
                      Download
                    </button>
                    <button
                      onClick={() => {
                        setDeleteDialog({ open: true, transcription });
                      }}
                      disabled={deletingItems.has(transcription.filename)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        deletingItems.has(transcription.filename)
                          ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                          : 'text-red-600 hover:text-red-800 hover:bg-red-50'
                      }`}
                    >
                      {deletingItems.has(transcription.filename) ? (
                        <span className="flex items-center">
                          <svg className="animate-spin h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
                            <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75"></path>
                          </svg>
                          Deleting...
                        </span>
                      ) : (
                        'Delete'
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>No saved transcriptions found.</p>
              <p className="text-sm mt-2">Record some audio to see transcriptions here.</p>
            </div>
          )}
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

        <VoiceTips />
       
      </div>
    </div>
  );
};

export default VoiceTimeEntryPage; 