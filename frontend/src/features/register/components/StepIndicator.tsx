import { User, Briefcase } from 'lucide-react'
import { RegistrationStep } from '../types'

interface StepIndicatorProps {
  currentStep: RegistrationStep
}

// Shows progress dots at top of form
export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const isStepActive = (step: number) => currentStep >= step

  return (
    <div className="flex items-center justify-center space-x-8">
      {/* Step 1: Basic Info */}
      <div className={`flex items-center space-x-3 transition-all duration-300 ${isStepActive(1) ? 'text-gray-900' : 'text-gray-400'}`}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isStepActive(1) ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
          <User className="w-5 h-5" />
        </div>
        <div className="text-left">
          <div className="text-sm font-medium">Basic Info</div>
        </div>
      </div>

      {/* Connector line */}
      <div className={`w-16 h-0.5 transition-all duration-300 ${isStepActive(2) ? 'bg-gray-900' : 'bg-gray-300'}`} />

      {/* Step 2: Profile Details */}
      <div className={`flex items-center space-x-3 transition-all duration-300 ${isStepActive(2) ? 'text-gray-900' : 'text-gray-400'}`}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isStepActive(2) ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300'}`}>
          <Briefcase className="w-5 h-5" />
        </div>
        <div className="text-left">
          <div className="text-sm font-medium">Profile Details</div>
        </div>
      </div>
    </div>
  )
}
