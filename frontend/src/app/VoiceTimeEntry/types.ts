export interface VoiceCommand {
  id: number
  timestamp: string
  command: string
  parsed: {
    duration: string
    project: string
    category: string
    billable: boolean
  }
  status: 'completed' | 'pending' | 'error'
  confidence: number
}

export interface VoiceSettings {
  language: string
  sensitivity: number
  autoSubmit: boolean
  confidenceThreshold: number
}

export interface VoiceAnalytics {
  commandsThisWeek: number
  averageAccuracy: number
  avgProcessingTime: string
  timeSaved: string
} 