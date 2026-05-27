export function getConfidenceColor(confidence: number, themeColors?: any) {
  if (confidence >= 0.75) return { bg: themeColors?.accent || '#10b981', text: themeColors?.primary || '#065f46', label: 'Strong' }
  if (confidence >= 0.5) return { bg: '#f59e0b', text: '#92400e', label: 'Moderate' }
  return { bg: themeColors?.secondary || '#6b7280', text: themeColors?.primary || '#374151', label: 'Emerging' }
}

export function formatTimeRange(start: string, end: string) {
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const hour = h % 12 || 12
    return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`
  }
  return `${fmt(start)} - ${fmt(end)}`
}
