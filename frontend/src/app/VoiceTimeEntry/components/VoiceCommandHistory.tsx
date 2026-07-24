import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock } from 'lucide-react'
import { Transcription } from '../types'
import { copyToClipboard, downloadTextFile, formatFileSize } from '../utils'
import { useTheme } from '@/contexts/ThemeContext'
import { Skeleton } from '@/components/ui/skeleton'

interface VoiceCommandHistoryProps {
  transcriptions: Transcription[]
  loadingSaved: boolean
  deletingItems: Set<string>
  onDeleteTranscription: (transcription: Transcription) => void
}

const VoiceCommandHistory: React.FC<VoiceCommandHistoryProps> = ({
  transcriptions,
  loadingSaved,
  deletingItems,
  onDeleteTranscription
}) => {
  const { themeColors } = useTheme()

  return (
    <Card className="shadow-xl border-2" style={{
      backgroundColor: themeColors.background,
      borderColor: themeColors.primary
    }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2" style={{ color: themeColors.primary }}>
          <Clock className="h-5 w-5" style={{ color: themeColors.accent }} />
          Voice Command History
        </CardTitle>
        <CardDescription style={{ color: themeColors.secondary }}>
          Your recent voice transcriptions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loadingSaved ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="p-3 sm:p-4 rounded-lg border-2 space-y-3"
                style={{ backgroundColor: `${themeColors.primary}08`, borderColor: `${themeColors.primary}20` }}
              >
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-5 w-16" />
                </div>
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : transcriptions.length > 0 ? (
          <div className="space-y-4">
            {transcriptions.slice(0, 5).map((transcription, index) => (
              <div key={transcription.key} className="p-3 sm:p-4 rounded-lg border-2" style={{
                backgroundColor: `${themeColors.primary}08`,
                borderColor: `${themeColors.primary}20`
              }}>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className="border text-xs" style={{
                      backgroundColor: `${themeColors.accent}20`,
                      color: themeColors.accent,
                      borderColor: themeColors.accent
                    }}>
                      completed
                    </Badge>
                    <span className="text-xs" style={{ color: themeColors.secondary }}>
                      {new Date(transcription.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs w-fit" style={{
                    borderColor: themeColors.secondary,
                    color: themeColors.secondary
                  }}>
                    {formatFileSize(transcription.size)}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <p className="text-xs sm:text-sm" style={{ color: themeColors.primary }}>{transcription.text}</p>

                  <div className="flex items-center justify-end gap-1.5 sm:space-x-2 flex-wrap">
                    <button
                      onClick={() => copyToClipboard(transcription.text)}
                      className="px-3 py-1 text-xs rounded-md transition-opacity hover:opacity-80"
                      style={{
                        color: themeColors.primary,
                        backgroundColor: `${themeColors.primary}15`
                      }}
                    >
                      Copy
                    </button>
                    <button
                      onClick={() => downloadTextFile(transcription.text, transcription.filename)}
                      className="px-3 py-1 text-xs rounded-md transition-opacity hover:opacity-80"
                      style={{
                        color: themeColors.accent,
                        backgroundColor: `${themeColors.accent}15`
                      }}
                    >
                      Download
                    </button>
                    <button
                      onClick={() => onDeleteTranscription(transcription)}
                      disabled={deletingItems.has(transcription.filename)}
                      className="px-3 py-1 text-xs rounded-md transition-opacity"
                      style={deletingItems.has(transcription.filename) ? {
                        color: themeColors.secondary,
                        backgroundColor: `${themeColors.secondary}15`,
                        cursor: 'not-allowed',
                        opacity: 0.5
                      } : {
                        color: themeColors.accent,
                        backgroundColor: `${themeColors.accent}15`
                      }}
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
              </div>
            ))}

            {transcriptions.length > 5 && (
              <div className="text-center text-sm mt-4" style={{ color: themeColors.secondary }}>
                Showing 5 most recent commands. Total: {transcriptions.length}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8" style={{ color: themeColors.secondary }}>
            <p>No voice commands found.</p>
            <p className="text-sm mt-2">Record some audio to see your voice commands here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default VoiceCommandHistory 