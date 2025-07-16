import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Mic, Square, Brain, MessageSquare, CheckCircle, Send, RotateCcw, StopCircle } from 'lucide-react'

interface VoiceRecordingInterfaceProps {
  isRecording: boolean
  recordingDuration: string
  onToggleRecording: () => void
  isProcessing?: boolean
  currentTranscript?: string
  onStartRecording?: () => void
  onStopRecording?: () => void
}

const VoiceRecordingInterface: React.FC<VoiceRecordingInterfaceProps> = ({
  isRecording,
  recordingDuration,
  onToggleRecording,
  isProcessing = false,
  currentTranscript = '',
  onStartRecording,
  onStopRecording
}) => {
  return (
    <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50 overflow-hidden">
      <CardContent className="p-8">
        <div className="text-center space-y-6">
          
          <div className="relative">
            {/* Main Recording Button */}
            <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording 
                ? 'bg-gradient-to-r from-red-500 to-pink-600 shadow-2xl animate-pulse' 
                : 'bg-gradient-to-r from-purple-500 to-indigo-600 shadow-xl hover:shadow-2xl hover:scale-105'
            }`}>
              <Button
                onClick={isRecording ? undefined : onToggleRecording}
                className="w-full h-full rounded-full bg-transparent hover:bg-transparent border-0 p-0"
                disabled={isProcessing || isRecording}
              >
                {isProcessing ? (
                  <Brain className="h-12 w-12 text-white animate-spin" />
                ) : isRecording ? (
                  <Mic className="h-12 w-12 text-white" />
                ) : (
                  <Mic className="h-12 w-12 text-white" />
                )}
              </Button>
            </div>
            
            {isRecording && (
              <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full border-4 border-red-300 animate-ping"></div>
            )}
          </div>

          {/* Stop Button - Only show when recording */}
          {isRecording && !isProcessing && (
            <div className="flex justify-center">
              <Button
                onClick={onStopRecording || onToggleRecording}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
              >
                <StopCircle className="h-6 w-6 mr-2" />
                Stop Recording
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">
              {isProcessing 
                ? "Processing your command..." 
                : isRecording 
                  ? "Recording in progress..." 
                  : "Tap to start voice command"
              }
            </h2>
            <p className="text-gray-600">
              {isProcessing 
                ? "AI is analyzing your voice input" 
                : isRecording 
                  ? "Speak naturally, then click Stop when finished" 
                  : "Use natural language to log your time entries"
              }
            </p>
          </div>

          {/* Recording Duration Display */}
          {isRecording && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="text-3xl font-mono text-red-700 mb-2">
                {recordingDuration}
              </div>
              <p className="text-sm text-red-600">Recording duration</p>
            </div>
          )}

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
                        Transcription Complete
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Send className="h-3 w-3 mr-1" />
                          Use Command
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => window.location.reload()}>
                          <RotateCcw className="h-3 w-3 mr-1" />
                          New Recording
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
  )
}

export default VoiceRecordingInterface 