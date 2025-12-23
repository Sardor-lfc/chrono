import { useState } from 'react'
import { RegisterFormData, RegistrationStep } from '../types'
import { INITIAL_FORM_DATA } from '../constants'
import { validatePasswords, registerUser } from '../utils'
import { ERROR_MESSAGES } from '@/lib/constants'

// Handles all the form state and logic for registration
export function useRegisterForm() {
  const [formData, setFormData] = useState<RegisterFormData>(INITIAL_FORM_DATA)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [currentStep, setCurrentStep] = useState<RegistrationStep>(1)

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Update a single field in the form
  const updateField = (field: keyof RegisterFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Move to next step
  const nextStep = () => {
    if (currentStep < 2) setCurrentStep(2)
  }

  // Go back to previous step
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(1)
  }

  // Toggle password visibility
  const togglePassword = () => setShowPassword(prev => !prev)
  const toggleConfirmPassword = () => setShowConfirmPassword(prev => !prev)

  // Reset form to initial state
  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA)
    setCurrentStep(1)
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    // Validate passwords first
    const passwordError = validatePasswords(formData.password, formData.confirmPassword)
    if (passwordError) {
      setMessage(passwordError)
      setLoading(false)
      return
    }

    try {
      const result = await registerUser(formData)
      setMessage(result.message)
      if (result.success) {
        resetForm()
      }
    } catch {
      setMessage(ERROR_MESSAGES.NETWORK_ERROR)
    } finally {
      setLoading(false)
    }
  }

  return {
    formData,
    updateField,
    loading,
    message,
    currentStep,
    nextStep,
    prevStep,
    showPassword,
    showConfirmPassword,
    togglePassword,
    toggleConfirmPassword,
    handleSubmit
  }
}
