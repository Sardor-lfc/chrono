import { Input } from '@/components/ui/input'
import { INPUT_STYLES } from '../constants'

interface FormFieldProps {
  id: string
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
}

// Basic text/email input field with label
export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={INPUT_STYLES}
        required={required}
      />
    </div>
  )
}
