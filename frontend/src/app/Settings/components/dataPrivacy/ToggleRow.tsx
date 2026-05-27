import { Switch } from '@/components/ui/switch'
import type { LucideIcon } from 'lucide-react'

type IconColor = 'blue' | 'red' | 'green' | 'purple' | 'orange'

const colors: Record<IconColor, { bg: string; text: string }> = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  red: { bg: 'bg-red-100', text: 'text-red-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600' }
}

interface ToggleRowProps {
  icon: LucideIcon
  color: IconColor
  title: string
  description: string
  checked: boolean
  onCheckedChange: (value: boolean) => void
}

// icon + title/description on the left, a Switch on the right
export function ToggleRow({ icon: Icon, color, title, description, checked, onCheckedChange }: ToggleRowProps) {
  const c = colors[color]
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`p-2 ${c.bg} rounded-lg`}>
          <Icon className={`h-4 w-4 ${c.text}`} />
        </div>
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}
