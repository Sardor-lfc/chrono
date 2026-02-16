import { User, Briefcase } from 'lucide-react'
import { RegistrationStep } from '../types'

interface StepIndicatorProps {
  currentStep: RegistrationStep
}

// Shows progress dots at top of form
export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const isStepActive = (step: number) => currentStep >= step

  return (
    <div className="flex items-center justify-center space-x-4 sm:space-x-8">
      <div className={`flex items-center space-x-2 sm:space-x-3 transition-all duration-300 ${isStepActive(1) ? 'text-gray-900' : 'text-gray-400'}`}>
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all duration-300 ${isStepActive(1) ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
          <User className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <span className="text-xs sm:text-sm font-medium hidden sm:inline">Basic Info</span>
      </div>

      <div className={`w-8 sm:w-16 h-0.5 shrink-0 transition-all duration-300 ${isStepActive(2) ? 'bg-gray-900' : 'bg-gray-300'}`} />

      <div className={`flex items-center space-x-2 sm:space-x-3 transition-all duration-300 ${isStepActive(2) ? 'text-gray-900' : 'text-gray-400'}`}>
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all duration-300 ${isStepActive(2) ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
          <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <span className="text-xs sm:text-sm font-medium hidden sm:inline">Profile Details</span>
      </div>
    </div>
  )
}
