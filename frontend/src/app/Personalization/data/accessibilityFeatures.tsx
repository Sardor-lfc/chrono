import { Contrast, Type, Eye, MousePointer, Target } from 'lucide-react'
import { AccessibilityFeature } from '../types'

// every id here needs a matching [data-a11y~="..."] block in globals.css. dont add one until
// the css exists or the switch just flips and nothng happens.
export const accessibilityFeatures: AccessibilityFeature[] = [
  {
    id: 'high-contrast',
    name: 'High Contrast Mode',
    description: 'Darkens muted text and strengthens borders',
    icon: <Contrast className="h-5 w-5" />,
    category: 'visual'
  },
  {
    id: 'large-text',
    name: 'Large Text',
    description: 'Scales text up across the whole app',
    icon: <Type className="h-5 w-5" />,
    category: 'visual'
  },
  {
    id: 'focus-indicators',
    name: 'Focus Indicators',
    description: 'Thick outline on whatever the keyboard is focused on',
    icon: <Eye className="h-5 w-5" />,
    category: 'visual'
  },
  {
    id: 'reduced-motion',
    name: 'Reduced Motion',
    description: 'Turns off animations, transitions and hover movement',
    icon: <MousePointer className="h-5 w-5" />,
    category: 'motor'
  },
  {
    id: 'simplified-ui',
    name: 'Simplified Interface',
    description: 'Drops shadows and gradients to cut visual noise',
    icon: <Target className="h-5 w-5" />,
    category: 'cognitive'
  }
]
