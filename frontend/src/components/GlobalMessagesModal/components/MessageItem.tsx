import React from 'react'
import { Message } from '../types'
import { isOwnMessage } from '../utils'
import { MESSAGE_STYLES } from '../constants'

interface MessageItemProps {
  message: Message
}

/**
 * Displays a single message bubble
 */
const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isOwn = isOwnMessage(message.senderId)
  const styles = isOwn ? MESSAGE_STYLES.OWN_MESSAGE : MESSAGE_STYLES.OTHER_MESSAGE

  return (
    <div className={`flex ${styles.container}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${styles.bubble}`}>
        <p className="text-sm">{message.content}</p>
        <p className={`text-xs mt-1 ${styles.timestamp}`}>
          {message.timestamp}
        </p>
      </div>
    </div>
  )
}

export default MessageItem
