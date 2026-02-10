import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Mic, Brain, MessageSquare, CheckCircle, Send, RotateCcw, StopCircle, Play } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

interface VoiceRecordingInterfaceProps {
  isRecording: boolean
  recordingDuration: string
  onToggleRecording: () => void
  isProcessing?: boolean
  currentTranscript?: string
  onStartRecording?: () => void
  onStopRecording?: () => void
  onNewRecording?: () => void
}

const VoiceRecordingInterface: React.FC<VoiceRecordingInterfaceProps> = ({
  isRecording,
  recordingDuration,
  onToggleRecording,
  isProcessing = false,
  currentTranscript = '',
  onStartRecording,
  onStopRecording,
  onNewRecording
}) => {
  const { themeColors } = useTheme()

  const handleButtonClick = () => {
    if (isRecording) {
      if (onStopRecording) {
        onStopRecording();
      } else {
        onToggleRecording();
      }
    } else {
      if (onStartRecording) {
        onStartRecording();
      } else {
        onToggleRecording();
      }
    }
  };

  return (
    <Card className="shadow-lg border-2 overflow-hidden" style={{
      backgroundColor: themeColors.background,
      borderColor: themeColors.primary
    }}>
      <CardContent className="p-4 sm:p-6 md:p-8">
        <div className="text-center space-y-5 sm:space-y-6 md:space-y-8">

          {/* Main Recording Button */}
          <div className="relative flex items-center justify-center">
            <div
              className={`relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full flex items-center justify-center transition-all duration-700 ease-out shadow-2xl ${isRecording ? '' : 'hover:scale-105'}`}
              style={{
                background: isRecording
                  ? `linear-gradient(to right, ${themeColors.accent}, ${themeColors.accent})`
                  : isProcessing
                    ? `linear-gradient(to right, ${themeColors.primary}, ${themeColors.primary})`
                    : `linear-gradient(to right, ${themeColors.secondary}, ${themeColors.secondary})`,
                transform: isRecording ? 'scale(1.1)' : 'scale(1)',
                cursor: isProcessing ? 'default' : 'pointer'
              }}
            >

              {/* Animated Ring */}
              {isRecording && (
                <div className="absolute inset-0 rounded-full border-4 animate-ping opacity-60 pointer-events-none" style={{
                  borderColor: themeColors.accent
                }}></div>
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
                  <Brain className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 text-white animate-spin" />
                ) : isRecording ? (
                  <StopCircle className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 text-white animate-pulse" />
                ) : (
                  <Play className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 text-white" />
                )}
              </Button>
            </div>
          </div>

          {/* Status Text */}
          <div className="space-y-2 sm:space-y-3">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold transition-colors duration-300" style={{
              color: isProcessing || isRecording ? themeColors.primary : themeColors.secondary
            }}>
              {isProcessing
                ? "Processing your command..."
                : isRecording
                  ? "Recording in progress..."
                  : "Ready to record"
              }
            </h2>
            <p className="text-sm transition-colors duration-300" style={{
              color: themeColors.secondary
            }}>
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
            <div className="rounded-2xl p-4 sm:p-6 max-w-xs mx-auto border-2" style={{
              backgroundColor: `${themeColors.accent}15`,
              borderColor: themeColors.accent
            }}>
              <div className="text-2xl sm:text-3xl md:text-4xl font-mono mb-2 tracking-wider" style={{ color: themeColors.primary }}>
                {recordingDuration}
              </div>
              <p className="text-xs uppercase tracking-wide" style={{ color: themeColors.secondary }}>Recording Duration</p>
            </div>
          )}

          {/* Audio Visualizer */}
          {isRecording && (
            <div className="flex items-end justify-center gap-1 py-6">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 rounded-full transition-all duration-300 ease-in-out"
                  style={{
                    background: `linear-gradient(to top, ${themeColors.accent}, ${themeColors.primary})`,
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
                    className="w-3 h-3 rounded-full animate-bounce"
                    style={{
                      backgroundColor: themeColors.primary,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Transcript Display */}
          {currentTranscript && (
            <Card className="max-w-2xl mx-auto border-2" style={{
              backgroundColor: `${themeColors.accent}10`,
              borderColor: themeColors.accent
            }}>
              <CardContent className="p-3 sm:p-4 md:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2 rounded-lg shrink-0" style={{ backgroundColor: `${themeColors.accent}20` }}>
                    <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: themeColors.accent }} />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium mb-2 sm:mb-3 text-sm sm:text-base" style={{ color: themeColors.primary }}>Detected Command:</p>
                    <p className="text-sm sm:text-base md:text-lg leading-relaxed" style={{ color: themeColors.secondary }}>{currentTranscript}</p>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-4 sm:mt-6">
                      <Badge className="border text-xs" style={{
                        backgroundColor: `${themeColors.accent}20`,
                        color: themeColors.accent,
                        borderColor: themeColors.accent
                      }}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Transcription Complete
                      </Badge>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={onNewRecording}
                        style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                      >
                        <RotateCcw className="h-3 w-3 mr-1" />
                        New Recording
                      </Button>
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