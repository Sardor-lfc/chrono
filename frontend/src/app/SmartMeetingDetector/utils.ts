import { GapColor, ColorClasses } from './types'

const colorMap: Record<GapColor, ColorClasses> = {
  blue: { bg: 'bg-blue-500', text: 'text-blue-600', border: 'border-blue-200', light: 'bg-blue-50' },
  purple: { bg: 'bg-purple-500', text: 'text-purple-600', border: 'border-purple-200', light: 'bg-purple-50' },
  amber: { bg: 'bg-amber-500', text: 'text-amber-600', border: 'border-amber-200', light: 'bg-amber-50' },
  green: { bg: 'bg-green-500', text: 'text-green-600', border: 'border-green-200', light: 'bg-green-50' }
}

export function getColorClasses(color: GapColor): ColorClasses {
  return colorMap[color] || colorMap.blue
}

export function formatAttendees(attendees: string[], maxVisible = 2): string {
  if (attendees.length === 0) return ''

  const visible = attendees.slice(0, maxVisible).join(', ')
  const remaining = attendees.length - maxVisible

  return remaining > 0 ? `${visible} +${remaining} more` : visible
}
