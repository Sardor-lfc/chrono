// helper to check if a color is dark
export const isDarkColor = (color: string): boolean => {
  const hex = color.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness < 128
}

// get text color based on background
export const getTextColor = (backgroundColor: string): string => {
  return isDarkColor(backgroundColor) ? '#ffffff' : '#111111'
}

// get subtext color based on background
export const getSubtextColor = (backgroundColor: string): string => {
  return isDarkColor(backgroundColor) ? '#e5e5e5' : '#666666'
}

// get border color with opacity
export const getBorderColor = (color: string, opacity: string = '30'): string => {
  return `${color}${opacity}`
}
