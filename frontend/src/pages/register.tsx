'use client'

import Link from 'next/link'
import { Clock, Timer } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

import { useRegisterForm } from '@/features/register/hooks/useRegisterForm'
import {
  StepIndicator,
  BasicInfoStep,
  ProfileStep,
  MessageAlert
} from '@/features/register/components'

export default function RegisterPage() {
  const {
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
  } = useRegisterForm()

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16 sm:p-6">
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
        <Link href="/" className="flex items-center space-x-2">
          <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900" />
          <span className="text-base sm:text-lg font-semibold text-gray-900">Chrono</span>
        </Link>
      </div>

      <div className="w-full max-w-2xl space-y-6 sm:space-y-8">
        <div className="text-center space-y-4 sm:space-y-6">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto">
            <Timer className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Create your account
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Join Chrono to start tracking your time professionally
            </p>
          </div>

          <StepIndicator currentStep={currentStep} />
        </div>

        {/* Form card */}
        <Card className="bg-white border border-gray-200 shadow-lg">
          <CardContent className="p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {currentStep === 1 && (
                <BasicInfoStep
                  formData={formData}
                  updateField={updateField}
                  showPassword={showPassword}
                  showConfirmPassword={showConfirmPassword}
                  togglePassword={togglePassword}
                  toggleConfirmPassword={toggleConfirmPassword}
                  onNext={nextStep}
                />
              )}

              {currentStep === 2 && (
                <ProfileStep
                  formData={formData}
                  updateField={updateField}
                  onBack={prevStep}
                  loading={loading}
                />
              )}

              <MessageAlert message={message} />
            </form>

            {/* Divider */}
            <div className="relative py-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-sm text-gray-500">or</span>
              </div>
            </div>

            {/* Login link */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                Already have an account?{' '}
                <Link href="/login" className="text-gray-900 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">© 2024 Chrono</p>
        </div>
      </div>
    </div>
  )
}
