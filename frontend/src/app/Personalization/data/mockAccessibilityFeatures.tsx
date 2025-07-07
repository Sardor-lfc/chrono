import { Volume2, Contrast, Type, Keyboard, Eye, MousePointer, Target } from 'lucide-react'
import { AccessibilityFeature } from '../types'

export const accessibilityFeatures: AccessibilityFeature[] = [
  {
    id: 'screen-reader',
    name: 'Screen Reader Support',
    description: 'Enhanced compatibility with screen reading software',
    icon: <Volume2 className="h-5 w-5" />,
    enabled: true,
    category: 'auditory'
  },
  {
    id: 'high-contrast',
    name: 'High Contrast Mode',
    description: 'Increased contrast for better visibility',
    icon: <Contrast className="h-5 w-5" />,
    enabled: false,
    category: 'visual'
  },
  {
    id: 'large-text',
    name: 'Large Text',
    description: 'Increase font size throughout the application',
    icon: <Type className="h-5 w-5" />,
    enabled: false,
    category: 'visual'
  },
  {
    id: 'keyboard-navigation',
    name: 'Enhanced Keyboard Navigation',
    description: 'Navigate entirely using keyboard shortcuts',
    icon: <Keyboard className="h-5 w-5" />,
    enabled: true,
    category: 'motor'
  },
  {
    id: 'focus-indicators',
    name: 'Focus Indicators',
    description: 'Clear visual indicators for focused elements',
    icon: <Eye className="h-5 w-5" />,
    enabled: true,
    category: 'visual'
  },
  {
    id: 'reduced-motion',
    name: 'Reduced Motion',
    description: 'Minimize animations and transitions',
    icon: <MousePointer className="h-5 w-5" />,
    enabled: false,
    category: 'visual'
  },
  {
    id: 'simplified-ui',
    name: 'Simplified Interface',
    description: 'Reduce visual complexity for better focus',
    icon: <Target className="h-5 w-5" />,
    enabled: false,
    category: 'cognitive'
  },
  {
    id: 'sound-notifications',
    name: 'Audio Notifications',
    description: 'Sound alerts for important events',
    icon: <Volume2 className="h-5 w-5" />,
    enabled: true,
    category: 'auditory'
  }
] 