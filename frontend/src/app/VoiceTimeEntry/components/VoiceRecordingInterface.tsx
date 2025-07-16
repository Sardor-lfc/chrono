import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Mic, Brain, MessageSquare, CheckCircle, Send, RotateCcw, StopCircle, Play } from 'lucide-react'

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
  const handleButtonClick = () => {
    console.log('Button clicked! isRecording:', isRecording, 'isProcessing:', isProcessing);
    
    if (isRecording) {
      console.log('Attempting to stop recording...');
      if (onStopRecording) {
        console.log('Calling onStopRecording');
        onStopRecording();
      } else {
        console.log('Calling onToggleRecording');
        onToggleRecording();
      }
    } else {
      console.log('Attempting to start recording...');
      if (onStartRecording) {
        console.log('Calling onStartRecording');
        onStartRecording();
      } else {
        console.log('Calling onToggleRecording');
        onToggleRecording();
      }
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
      <CardContent className="p-8">
        <div className="text-center space-y-8">
          
          {/* Main Recording Button */}
          <div className="relative flex items-center justify-center">
            <div className={`relative w-40 h-40 rounded-full flex items-center justify-center transition-all duration-700 ease-out ${
              isRecording 
                ? 'bg-gradient-to-r from-red-500 to-red-600 shadow-2xl shadow-red-500/30 scale-110 hover:scale-115 cursor-pointer' 
                : isProcessing
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 shadow-2xl shadow-blue-500/30'
                  : 'bg-gradient-to-r from-slate-600 to-slate-700 shadow-xl shadow-slate-500/20 hover:shadow-2xl hover:shadow-slate-500/30 hover:scale-105'
            }`}>
              
              {/* Animated Ring */}
              {isRecording && (
                <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping opacity-60 pointer-events-none"></div>
              )}
              
              {/* Inner Button */}
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleButtonClick();
                }}
                className="w-full h-full rounded-full bg-transparent hover:bg-transparent border-0 p-0 shadow-none relative z-10"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <Brain className="h-16 w-16 text-white animate-spin" />
                ) : isRecording ? (
                  <StopCircle className="h-16 w-16 text-white animate-pulse" />
                ) : (
                  <Play className="h-16 w-16 text-white" />
                )}
              </Button>
            </div>
          </div>

          {/* Status Text */}
          <div className="space-y-3">
            <h2 className={`text-2xl font-semibold transition-colors duration-300 ${
              isProcessing 
                ? 'text-blue-700' 
                : isRecording 
                  ? 'text-red-700' 
                  : 'text-slate-700'
            }`}>
              {isProcessing 
                ? "Processing your command..." 
                : isRecording 
                  ? "Recording in progress..." 
                  : "Ready to record"
              }
            </h2>
            <p className={`text-sm transition-colors duration-300 ${
              isProcessing 
                ? 'text-blue-600' 
                : isRecording 
                  ? 'text-red-600' 
                  : 'text-slate-600'
            }`}>
              {isProcessing 
                ? "AI is analyzing your voice input" 
                : isRecording 
                  ? "Click the button above to stop recording" 
                  : "Click the button above to start recording"
              }
            </p>
          </div>

          {/* Recording Duration */}
          {isRecording && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-xs mx-auto">
              <div className="text-4xl font-mono text-red-700 mb-2 tracking-wider">
                {recordingDuration}
              </div>
              <p className="text-xs text-red-600 uppercase tracking-wide">Recording Duration</p>
            </div>
          )}

          {/* Audio Visualizer */}
          {isRecording && (
            <div className="flex items-end justify-center gap-1 py-6">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 bg-gradient-to-t from-red-500 to-red-400 rounded-full transition-all duration-300 ease-in-out"
                  style={{
                    height: `${Math.random() * 32 + 8}px`,
                    animationDelay: `${i * 0.15}s`
                  }}
                />
              ))}
            </div>
          )}

          {/* Processing Animation */}
          {isProcessing && (
            <div className="flex items-center justify-center gap-2 py-4">
              <div className="flex space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                    style={{
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Transcript Display */}
          {currentTranscript && (
            <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-slate-900 mb-3">Detected Command:</p>
                    <p className="text-slate-700 italic text-lg leading-relaxed">"{currentTranscript}"</p>
                    
                    <div className="flex items-center gap-4 mt-6">
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Transcription Complete
                      </Badge>
                      
                      <div className="flex gap-3">
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 shadow-md">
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