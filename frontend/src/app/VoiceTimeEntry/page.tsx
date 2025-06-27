'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square, 
  Volume2, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  
  Brain,
  MessageSquare,
  Zap,
  RotateCcw,
  Send,
  Settings,
  Languages,
  Headphones
} from 'lucide-react';

const VoiceTimeEntryPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [voiceCommands, setVoiceCommands] = useState([]);

  // Mock voice command history
  const recentCommands = [
    {
      id: 1,
      timestamp: '2:34 PM',
      command: "Log 3 hours on Project Alpha for client development",
      parsed: {
        duration: "3 hours",
        project: "Project Alpha",
        category: "Client Development",
        billable: true
      },
      status: "completed",
      confidence: 95
    },
    {
      id: 2,
      timestamp: '1:15 PM',
      command: "Add 45 minutes to meeting with design team",
      parsed: {
        duration: "45 minutes",
        project: "Team Meeting",
        category: "Internal Meeting",
        billable: false
      },
      status: "completed",
      confidence: 88
    },
    {
      id: 3,
      timestamp: '11:30 AM',
      command: "Track 2.5 hours for database optimization work",
      parsed: {
        duration: "2.5 hours",
        project: "Database Optimization",
        category: "Development",
        billable: true
      },
      status: "pending",
      confidence: 92
    }
  ];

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

  const handleStartRecording = () => {
    setIsRecording(true);
    setCurrentTranscript('');
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setCurrentTranscript("Log 1.5 hours on Project Beta for frontend development");
      setIsProcessing(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl shadow-lg">
              <Mic className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Voice Time Entry
              </h1>
              <p className="text-gray-600 mt-1">
                Natural language processing for effortless time tracking
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Languages className="h-3 w-3 mr-1" />
              {voiceSettings.language}
            </Badge>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Voice Settings
            </Button>
          </div>
        </div>

        {/* Voice Recording Interface */}
        <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50 overflow-hidden">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              
              {/* Recording Button */}
              <div className="relative">
                <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                  isRecording 
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 shadow-2xl animate-pulse' 
                    : 'bg-gradient-to-r from-purple-500 to-indigo-600 shadow-xl hover:shadow-2xl hover:scale-105'
                }`}>
                  <Button
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className="w-full h-full rounded-full bg-transparent hover:bg-transparent border-0 p-0"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <Brain className="h-12 w-12 text-white animate-spin" />
                    ) : isRecording ? (
                      <Square className="h-12 w-12 text-white" />
                    ) : (
                      <Mic className="h-12 w-12 text-white" />
                    )}
                  </Button>
                </div>
                
                {isRecording && (
                  <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full border-4 border-red-300 animate-ping"></div>
                )}
              </div>

              {/* Status Text */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {isProcessing 
                    ? "Processing your command..." 
                    : isRecording 
                      ? "Listening..." 
                      : "Tap to start voice command"
                  }
                </h2>
                <p className="text-gray-600">
                  {isProcessing 
                    ? "AI is analyzing your voice input" 
                    : isRecording 
                      ? "Speak naturally: 'Log 2 hours on Project X for development'" 
                      : "Use natural language to log your time entries"
                  }
                </p>
              </div>

              {/* Audio Waveform Visualization */}
              {isRecording && (
                <div className="flex items-center justify-center gap-1 py-4">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 40 + 10}px`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Current Transcript */}
              {currentTranscript && (
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div className="flex-1 text-left">
                        <p className="font-medium text-gray-900 mb-2">Detected Command:</p>
                        <p className="text-gray-700 italic">"{currentTranscript}"</p>
                        <div className="flex items-center gap-4 mt-3">
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Confidence: 92%
                          </Badge>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              <Send className="h-3 w-3 mr-1" />
                              Confirm
                            </Button>
                            <Button size="sm" variant="outline">
                              <RotateCcw className="h-3 w-3 mr-1" />
                              Retry
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Quick Voice Commands */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-600" />
                Quick Commands
              </CardTitle>
              <CardDescription>
                Tap to use these common voice commands
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickCommands.map((command, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-4 hover:bg-purple-50 hover:border-purple-300"
                  onClick={() => setCurrentTranscript(command)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1 bg-purple-100 rounded">
                      <Mic className="h-3 w-3 text-purple-600" />
                    </div>
                    <span className="text-sm">{command}</span>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Voice Command History */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Recent Commands
              </CardTitle>
              <CardDescription>
                Your latest voice time entries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentCommands.map((command) => (
                <div key={command.id} className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(command.status)}>
                        {command.status}
                      </Badge>
                      <span className="text-xs text-gray-500">{command.timestamp}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {command.confidence}% confidence
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-700 italic">"{command.command}"</p>
                    
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <span className="ml-1 font-medium">{command.parsed.duration}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Project:</span>
                        <span className="ml-1 font-medium">{command.parsed.project}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Category:</span>
                        <span className="ml-1 font-medium">{command.parsed.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Billable:</span>
                        <span className={`ml-1 font-medium ${command.parsed.billable ? 'text-green-600' : 'text-orange-600'}`}>
                          {command.parsed.billable ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Voice Analytics */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Headphones className="h-5 w-5" />
              Voice Analytics
            </CardTitle>
            <CardDescription className="text-indigo-100">
              Your voice command usage and accuracy metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">127</div>
                <div className="text-sm text-indigo-200">Commands This Week</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">94%</div>
                <div className="text-sm text-indigo-200">Average Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">2.3s</div>
                <div className="text-sm text-indigo-200">Avg Processing Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">18h</div>
                <div className="text-sm text-indigo-200">Time Saved</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Voice Tips */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-green-600" />
              Voice Command Tips
            </CardTitle>
            <CardDescription>
              Best practices for accurate voice time entry
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Command Examples:</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="font-medium text-green-800">"Log 3 hours on Project Alpha for development"</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="font-medium text-blue-800">"Add 45 minutes to client meeting today"</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="font-medium text-purple-800">"Track 2.5 hours for code review yesterday"</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Tips for Better Recognition:</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Speak clearly and at a normal pace</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Use specific project names and time durations</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Include context like "for development" or "client meeting"</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Minimize background noise for better accuracy</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VoiceTimeEntryPage; 