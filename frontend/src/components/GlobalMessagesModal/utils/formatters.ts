/**
 * Gets initials from a name for avatar display
 */
export const getInitials = (name: string): string => {
  return name.charAt(0).toUpperCase()
}

/**
 * Gets full initials from a name (first + last)
 */
export const getFullInitials = (name: string): string => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

/**
 * Formats timestamp for message display
 */
export const formatTimestamp = (timestamp: string): string => {
  if (timestamp === 'now') return 'now'

  try {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return 'now'
    if (diffMins < 60) return `${diffMins}m ago`

    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`

    const diffDays = Math.floor(diffHours / 24)
    if (diffDays < 7) return `${diffDays}d ago`

    return date.toLocaleDateString()
  } catch {
    return timestamp
  }
}

/**
 * Truncates message content for preview
 */
export const truncateMessage = (message: string, maxLength: number = 50): string => {
  if (message.length <= maxLength) return message
  return message.slice(0, maxLength) + '...'
}
