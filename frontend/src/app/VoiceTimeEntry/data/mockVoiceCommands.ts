import { VoiceCommand } from '../types'

export const recentCommands: VoiceCommand[] = [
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
] 