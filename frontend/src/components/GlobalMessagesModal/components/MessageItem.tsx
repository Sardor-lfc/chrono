import React from 'react'
import { Message } from '../types'
import { isOwnMessage } from '../utils'
import { MESSAGE_STYLES } from '../constants'

interface MessageItemProps {
  message: Message
}

function formatTimestamp(timestamp: string): string {
  if (!timestamp) return ''
  if (timestamp === 'now' || !timestamp.includes('T')) return timestamp

  try {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return 'now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`

    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  } catch {
    return timestamp
  }
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isOwn = isOwnMessage(message.senderId)
  const styles = isOwn ? MESSAGE_STYLES.OWN_MESSAGE : MESSAGE_STYLES.OTHER_MESSAGE

  return (
    <div className={`flex ${styles.container}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${styles.bubble}`}>
        <p className="text-sm">{message.content}</p>
        <p className={`text-xs mt-1 ${styles.timestamp}`}>
          {formatTimestamp(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

export default MessageItem
