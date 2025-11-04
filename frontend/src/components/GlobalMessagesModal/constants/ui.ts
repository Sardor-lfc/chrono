// UI styling constants
export const MESSAGE_STYLES = {
  OWN_MESSAGE: {
    container: 'justify-end',
    bubble: 'bg-blue-600 text-white',
    timestamp: 'text-blue-100'
  },
  OTHER_MESSAGE: {
    container: 'justify-start',
    bubble: 'bg-gray-200 text-gray-900',
    timestamp: 'text-gray-500'
  }
} as const

// Avatar and online status sizes
export const AVATAR_SIZES = {
  SMALL: 'h-8 w-8',
  MEDIUM: 'h-10 w-10',
  LARGE: 'h-12 w-12'
} as const

// Online indicator size
export const ONLINE_INDICATOR_SIZE = 'h-3 w-3'
