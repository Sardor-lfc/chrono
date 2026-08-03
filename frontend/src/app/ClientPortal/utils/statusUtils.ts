import { 
  CheckCircle, 
  AlertCircle, 
  CheckSquare, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  Send, 
  XCircle 
} from 'lucide-react'

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'on-track': return 'text-green-600 bg-green-50 border-green-200'
    case 'delayed': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    case 'completed': return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'pending': return 'text-orange-600 bg-orange-50 border-orange-200'
    case 'approved': return 'text-green-600 bg-green-50 border-green-200'
    case 'rejected': return 'text-red-600 bg-red-50 border-red-200'
    case 'paid': return 'text-green-600 bg-green-50 border-green-200'
    case 'sent': return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'overdue': return 'text-red-600 bg-red-50 border-red-200'
    case 'draft': return 'text-gray-600 bg-gray-50 border-gray-200'
    case 'void': return 'text-red-600 bg-red-50 border-red-200'
    default: return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'on-track': return CheckCircle
    case 'delayed': return AlertCircle
    case 'completed': return CheckSquare
    case 'pending': return Clock
    case 'approved': return ThumbsUp
    case 'rejected': return ThumbsDown
    case 'paid': return CheckCircle
    case 'sent': return Send
    case 'overdue': return XCircle
    case 'draft': return Clock
    case 'void': return XCircle
    default: return Clock
  }
} 