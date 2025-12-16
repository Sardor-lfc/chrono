// Form data that user fills in during registration
export interface RegisterFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  photoId: string
  jobTitle: string
  joinedDate: string
  company: string
  phoneNumber: string
  timezone: string
  bio: string
}

// Timezone option for the dropdown
export interface TimezoneOption {
  value: string
  label: string
}

// Which step the user is on (1 = basic info, 2 = profile details)
export type RegistrationStep = 1 | 2
