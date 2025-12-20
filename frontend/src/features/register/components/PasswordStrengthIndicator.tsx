import { Check, X } from 'lucide-react'
import {
  checkPasswordStrength,
  STRENGTH_COLORS,
  STRENGTH_TEXT_COLORS,
  STRENGTH_LABELS
} from '../passwordStrength'

interface PasswordStrengthIndicatorProps {
  password: string
  showRequirements?: boolean  // show the checklist below the bar
}

// Shows password strength bar and optional requirements checklist
export function PasswordStrengthIndicator({
  password,
  showRequirements = true
}: PasswordStrengthIndicatorProps) {
  // Don't show anything if no password typed yet
  if (!password) {
    return null
  }

  const { score, level, requirements } = checkPasswordStrength(password)

  return (
    <div className="mt-2 space-y-2">
      {/* Strength bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Password strength</span>
          <span className={`text-xs font-medium ${STRENGTH_TEXT_COLORS[level]}`}>
            {STRENGTH_LABELS[level]}
          </span>
        </div>

        {/* Progress bar background */}
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          {/* Filled portion based on score */}
          <div
            className={`h-full transition-all duration-300 rounded-full ${STRENGTH_COLORS[level]}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Requirements checklist */}
      {showRequirements && (
        <ul className="space-y-1">
          {requirements.map((req, index) => (
            <li
              key={index}
              className={`flex items-center gap-2 text-xs ${
                req.met ? 'text-green-600' : 'text-gray-400'
              }`}
            >
              {req.met ? (
                <Check className="w-3 h-3" />
              ) : (
                <X className="w-3 h-3" />
              )}
              {req.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
