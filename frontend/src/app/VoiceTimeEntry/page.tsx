'use client';

import React, { useEffect, useState } from 'react';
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

const VoiceTimeEntryPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');

  const handleStartRecording = () => {
    setIsRecording(true);
    setCurrentTranscript('');
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsProcessing(true);
    
    setTimeout(() => {
      setCurrentTranscript("Log 1.5 hours on Project Beta for frontend development");
      setIsProcessing(false);
    }, 2000);
  };
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/message')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error('Error fetching message:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <VoiceHeader voiceSettings={voiceSettings} />

        <VoiceRecordingInterface
          isRecording={isRecording}
          isProcessing={isProcessing}
          currentTranscript={currentTranscript}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
          onSetCurrentTranscript={setCurrentTranscript}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <QuickCommands
            quickCommands={quickCommands}
            onCommandClick={setCurrentTranscript}
          />

          <VoiceCommandHistory recentCommands={recentCommands} />
        </div>

        <VoiceAnalytics analytics={voiceAnalytics} />

        <VoiceTips />
        <h1>Frontend (Next.js)</h1>
        <p>Backend says: {message}</p>
      </div>
    </div>
  );
};

export default VoiceTimeEntryPage; 