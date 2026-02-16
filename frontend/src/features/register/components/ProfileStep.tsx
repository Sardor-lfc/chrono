import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { RegisterFormData } from '../types'
import { TIMEZONE_OPTIONS, INPUT_STYLES } from '../constants'
import { FormField } from './FormField'

interface ProfileStepProps {
  formData: RegisterFormData
  updateField: (field: keyof RegisterFormData, value: string) => void
  onBack: () => void
  loading: boolean
}

// Second step: job title, company, phone, timezone, bio
export function ProfileStep({
  formData,
  updateField,
  onBack,
  loading
}: ProfileStepProps) {
  // Handle file input separately since it works differently
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      updateField('photoId', file.name)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">Complete Your Profile</h3>
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          className="text-gray-600 hover:text-gray-900 text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 self-start sm:self-auto"
        >
          ← Back to Basic Info
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Photo upload */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="photoId" className="text-sm font-medium text-gray-700">
            Profile Photo
          </label>
          <Input
            id="photoId"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className={INPUT_STYLES}
          />
        </div>

        <FormField
          id="jobTitle"
          label="Job Title"
          value={formData.jobTitle}
          onChange={(value) => updateField('jobTitle', value)}
          placeholder="e.g. Software Engineer"
        />

        <FormField
          id="company"
          label="Company"
          value={formData.company}
          onChange={(value) => updateField('company', value)}
          placeholder="e.g. Tech Corp Inc."
        />

        <FormField
          id="phoneNumber"
          label="Phone Number"
          type="tel"
          value={formData.phoneNumber}
          onChange={(value) => updateField('phoneNumber', value)}
          placeholder="+1 (555) 123-4567"
        />

        <FormField
          id="joinedDate"
          label="Joined Date"
          type="date"
          value={formData.joinedDate}
          onChange={(value) => updateField('joinedDate', value)}
        />

        {/* Timezone dropdown */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="timezone" className="text-sm font-medium text-gray-700">
            Timezone
          </label>
          <select
            id="timezone"
            value={formData.timezone}
            onChange={(e) => updateField('timezone', e.target.value)}
            className={`w-full ${INPUT_STYLES}`}
          >
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bio textarea */}
      <div className="space-y-2">
        <label htmlFor="bio" className="text-sm font-medium text-gray-700">
          Bio
        </label>
        <textarea
          id="bio"
          value={formData.bio}
          onChange={(e) => updateField('bio', e.target.value)}
          placeholder="Tell us about yourself..."
          rows={4}
          className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 transition-colors resize-none"
        />
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Creating your account...</span>
          </div>
        ) : (
          <span>Complete Registration</span>
        )}
      </Button>
    </div>
  )
}
