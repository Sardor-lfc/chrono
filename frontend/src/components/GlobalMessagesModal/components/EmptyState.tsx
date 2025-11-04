import React from 'react'
import { MessageCircle } from 'lucide-react'
import { PLACEHOLDER_MESSAGES } from '../constants'

/**
 * Shown when no conversation is selected
 */
const EmptyState: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <MessageCircle className="h-16 w-16 mx-auto mb-4 text-gray-300" />
        <h3 className="text-lg font-medium mb-2 text-gray-900">
          {PLACEHOLDER_MESSAGES.SELECT_CONVERSATION}
        </h3>
        <p className="text-gray-600">
          Choose a conversation from the list to start messaging
        </p>
      </div>
    </div>
  )
}

export default EmptyState
