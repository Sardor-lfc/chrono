import { RegisterFormData, TimezoneOption } from './types'

// Empty form to start with or reset after successful registration
export const INITIAL_FORM_DATA: RegisterFormData = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  photoId: '',
  jobTitle: '',
  joinedDate: '',
  company: '',
  phoneNumber: '',
  timezone: 'America/New_York',
  bio: ''
}

// Common timezones users can pick from
export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' }
]

// Shared input styles so all fields look the same
export const INPUT_STYLES = 'h-12 px-4 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors'
