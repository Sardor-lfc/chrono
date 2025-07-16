import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock } from 'lucide-react'

interface VoiceCommandHistoryProps {
  transcriptions: any[]
  loadingSaved: boolean
  deletingItems: Set<string>
  onDeleteTranscription: (transcription: any) => void
}

const VoiceCommandHistory: React.FC<VoiceCommandHistoryProps> = ({ 
  transcriptions, 
  loadingSaved, 
  deletingItems, 
  onDeleteTranscription 
}) => {
  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-600" />
          Voice Command History
        </CardTitle>
        <CardDescription>
          Your recent voice transcriptions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loadingSaved ? (
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>
            <span className="text-gray-600">Loading voice commands...</span>
          </div>
        ) : transcriptions.length > 0 ? (
          <div className="space-y-4">
            {transcriptions.slice(0, 5).map((transcription, index) => (
              <div key={transcription.key} className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      completed
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {new Date(transcription.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {Math.round(transcription.size / 1024)} KB
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <p className="text-sm text-gray-700 italic">"{transcription.text}"</p>
                  
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(transcription.text);
                      }}
                      className="px-3 py-1 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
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
                      className="px-3 py-1 text-xs text-green-600 hover:text-green-800 hover:bg-green-50 rounded-md transition-colors"
                    >
                      Download
                    </button>
                    <button
                      onClick={() => onDeleteTranscription(transcription)}
                      disabled={deletingItems.has(transcription.filename)}
                      className={`px-3 py-1 text-xs rounded-md transition-colors ${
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
              </div>
            ))}
            
            {transcriptions.length > 5 && (
              <div className="text-center text-sm text-gray-500 mt-4">
                Showing 5 most recent commands. Total: {transcriptions.length}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No voice commands found.</p>
            <p className="text-sm mt-2">Record some audio to see your voice commands here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default VoiceCommandHistory 