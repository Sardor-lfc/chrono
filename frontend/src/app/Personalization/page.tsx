"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Palette, 
  Accessibility, 
  Keyboard, 
  Brain, 
  Globe, 
  Sun, 
  Moon, 
  Monitor, 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX, 
  Type, 
  Contrast, 
  MousePointer, 
  Zap, 
  TrendingUp, 
  Clock, 
  Target, 
  BarChart3, 
  Lightbulb, 
  Settings, 
  Save, 
  RotateCcw, 
  Download, 
  Upload, 
  Check, 
  CheckCircle,
  AlertCircle, 
  Info, 
  Star,
  ChevronRight,
  Plus,
  Minus,
  Command,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight
} from 'lucide-react'

interface Theme {
  id: string
  name: string
  description: string
  preview: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
  category: 'light' | 'dark' | 'high-contrast' | 'custom'
}

interface AccessibilityFeature {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  enabled: boolean
  category: 'visual' | 'motor' | 'cognitive' | 'auditory'
}

interface KeyboardShortcut {
  id: string
  action: string
  keys: string[]
  category: 'navigation' | 'actions' | 'editing' | 'views'
  customizable: boolean
}

interface ProductivityInsight {
  id: string
  title: string
  description: string
  type: 'tip' | 'warning' | 'achievement' | 'suggestion'
  impact: 'low' | 'medium' | 'high'
  category: 'time' | 'focus' | 'health' | 'efficiency'
}

const PersonalizationPage = () => {
  const [activeTab, setActiveTab] = useState('themes')
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState(16)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  const themes: Theme[] = [
    {
      id: 'default-light',
      name: 'Default Light',
      description: 'Clean and bright interface',
      preview: {
        primary: '#3B82F6',
        secondary: '#64748B',
        background: '#FFFFFF',
        accent: '#10B981'
      },
      category: 'light'
    },
    {
      id: 'default-dark',
      name: 'Default Dark',
      description: 'Easy on the eyes for night work',
      preview: {
        primary: '#60A5FA',
        secondary: '#94A3B8',
        background: '#1E293B',
        accent: '#34D399'
      },
      category: 'dark'
    },
    {
      id: 'ocean-breeze',
      name: 'Ocean Breeze',
      description: 'Calming blue tones',
      preview: {
        primary: '#0EA5E9',
        secondary: '#0284C7',
        background: '#F0F9FF',
        accent: '#06B6D4'
      },
      category: 'light'
    },
    {
      id: 'forest-green',
      name: 'Forest Green',
      description: 'Natural and focused',
      preview: {
        primary: '#059669',
        secondary: '#047857',
        background: '#F0FDF4',
        accent: '#10B981'
      },
      category: 'light'
    },
    {
      id: 'midnight-purple',
      name: 'Midnight Purple',
      description: 'Elegant dark theme',
      preview: {
        primary: '#8B5CF6',
        secondary: '#7C3AED',
        background: '#1E1B4B',
        accent: '#A855F7'
      },
      category: 'dark'
    },
    {
      id: 'high-contrast',
      name: 'High Contrast',
      description: 'Maximum visibility',
      preview: {
        primary: '#000000',
        secondary: '#4B5563',
        background: '#FFFFFF',
        accent: '#DC2626'
      },
      category: 'high-contrast'
    }
  ]

  const accessibilityFeatures: AccessibilityFeature[] = [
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

  const keyboardShortcuts: KeyboardShortcut[] = [
    {
      id: 'new-timer',
      action: 'Start New Timer',
      keys: ['Ctrl', 'N'],
      category: 'actions',
      customizable: true
    },
    {
      id: 'pause-timer',
      action: 'Pause/Resume Timer',
      keys: ['Space'],
      category: 'actions',
      customizable: true
    },
    {
      id: 'quick-search',
      action: 'Quick Search',
      keys: ['Ctrl', 'K'],
      category: 'navigation',
      customizable: true
    },
    {
      id: 'dashboard',
      action: 'Go to Dashboard',
      keys: ['G', 'D'],
      category: 'navigation',
      customizable: true
    },
    {
      id: 'projects',
      action: 'Go to Projects',
      keys: ['G', 'P'],
      category: 'navigation',
      customizable: true
    },
    {
      id: 'clients',
      action: 'Go to Clients',
      keys: ['G', 'C'],
      category: 'navigation',
      customizable: true
    },
    {
      id: 'save-entry',
      action: 'Save Time Entry',
      keys: ['Ctrl', 'S'],
      category: 'actions',
      customizable: true
    },
    {
      id: 'delete-entry',
      action: 'Delete Entry',
      keys: ['Delete'],
      category: 'editing',
      customizable: true
    },
    {
      id: 'toggle-theme',
      action: 'Toggle Dark Mode',
      keys: ['Ctrl', 'Shift', 'D'],
      category: 'views',
      customizable: true
    },
    {
      id: 'focus-mode',
      action: 'Toggle Focus Mode',
      keys: ['F'],
      category: 'views',
      customizable: true
    }
  ]

  const productivityInsights: ProductivityInsight[] = [
    {
      id: '1',
      title: 'Peak Performance Time',
      description: 'You\'re most productive between 9 AM - 11 AM. Schedule important tasks during this window.',
      type: 'tip',
      impact: 'high',
      category: 'time'
    },
    {
      id: '2',
      title: 'Break Reminder',
      description: 'You\'ve been working for 2.5 hours straight. Consider taking a 15-minute break.',
      type: 'warning',
      impact: 'medium',
      category: 'health'
    },
    {
      id: '3',
      title: 'Consistency Streak',
      description: 'Great job! You\'ve logged time for 12 consecutive days. Keep up the momentum!',
      type: 'achievement',
      impact: 'low',
      category: 'efficiency'
    },
    {
      id: '4',
      title: 'Focus Improvement',
      description: 'Try using the Pomodoro technique for better focus. Your current sessions average 45 minutes.',
      type: 'suggestion',
      impact: 'medium',
      category: 'focus'
    },
    {
      id: '5',
      title: 'Meeting Overload',
      description: 'You have 6 meetings scheduled today (60% of your time). Consider rescheduling non-essential ones.',
      type: 'warning',
      impact: 'high',
      category: 'time'
    }
  ]

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' }
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'tip': return <Lightbulb className="h-5 w-5 text-blue-500" />
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'achievement': return <Star className="h-5 w-5 text-green-500" />
      case 'suggestion': return <Info className="h-5 w-5 text-purple-500" />
      default: return <Info className="h-5 w-5 text-gray-500" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'tip': return 'border-blue-200 bg-blue-50'
      case 'warning': return 'border-yellow-200 bg-yellow-50'
      case 'achievement': return 'border-green-200 bg-green-50'
      case 'suggestion': return 'border-purple-200 bg-purple-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  const renderKeyboardKey = (key: string) => {
    const keyIcons: { [key: string]: React.ReactNode } = {
      'ArrowUp': <ArrowUp className="h-3 w-3" />,
      'ArrowDown': <ArrowDown className="h-3 w-3" />,
      'ArrowLeft': <ArrowLeft className="h-3 w-3" />,
      'ArrowRight': <ArrowRight className="h-3 w-3" />
    }

    const keyLabels: { [key: string]: string } = {
      'Enter': '↵',
      'Space': '␣',
      'Backspace': '⌫',
      'Shift': '⇧',
      'Alt': '⌥'
    }

    return (
      <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
        {keyIcons[key] || keyLabels[key] || key}
      </kbd>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Personalization & Accessibility</h1>
                <p className="text-sm text-gray-600">Customize your experience and improve accessibility</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Settings
              </Button>
              <Button variant="outline" className="gap-2">
                <Upload className="h-4 w-4" />
                Import Settings
              </Button>
              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            <TabsTrigger value="themes" className="gap-2">
              <Palette className="h-4 w-4" />
              Themes
            </TabsTrigger>
            <TabsTrigger value="accessibility" className="gap-2">
              <Accessibility className="h-4 w-4" />
              Accessibility
            </TabsTrigger>
            <TabsTrigger value="shortcuts" className="gap-2">
              <Keyboard className="h-4 w-4" />
              Shortcuts
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Brain className="h-4 w-4" />
              Insights
            </TabsTrigger>
            <TabsTrigger value="language" className="gap-2">
              <Globe className="h-4 w-4" />
              Language
            </TabsTrigger>
          </TabsList>

          {/* Themes Tab */}
          <TabsContent value="themes" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Theme Customization</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Custom Theme
                </Button>
                <Button variant="outline" size="sm">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset to Default
                </Button>
              </div>
            </div>

            {/* Theme Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {themes.map((theme) => (
                <Card 
                  key={theme.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedTheme === theme.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  }`}
                  onClick={() => setSelectedTheme(theme.id)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{theme.name}</CardTitle>
                        <CardDescription>{theme.description}</CardDescription>
                      </div>
                      {selectedTheme === theme.id && (
                        <Check className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {/* Theme Preview */}
                    <div className="space-y-3">
                      <div 
                        className="h-20 rounded-lg border-2 p-3 flex items-center gap-2"
                        style={{ backgroundColor: theme.preview.background }}
                      >
                        <div 
                          className="h-4 w-8 rounded"
                          style={{ backgroundColor: theme.preview.primary }}
                        ></div>
                        <div 
                          className="h-4 w-6 rounded"
                          style={{ backgroundColor: theme.preview.secondary }}
                        ></div>
                        <div 
                          className="h-4 w-4 rounded"
                          style={{ backgroundColor: theme.preview.accent }}
                        ></div>
                      </div>
                      
                      <div className="flex gap-2">
                        <div className="flex-1 text-center">
                          <div 
                            className="h-3 w-full rounded mb-1"
                            style={{ backgroundColor: theme.preview.primary }}
                          ></div>
                          <span className="text-xs text-gray-500">Primary</span>
                        </div>
                        <div className="flex-1 text-center">
                          <div 
                            className="h-3 w-full rounded mb-1"
                            style={{ backgroundColor: theme.preview.secondary }}
                          ></div>
                          <span className="text-xs text-gray-500">Secondary</span>
                        </div>
                        <div className="flex-1 text-center">
                          <div 
                            className="h-3 w-full rounded mb-1"
                            style={{ backgroundColor: theme.preview.accent }}
                          ></div>
                          <span className="text-xs text-gray-500">Accent</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Theme Settings */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Additional Theme Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Font Size */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Font Size: {fontSize}px
                  </label>
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${((fontSize - 12) / (24 - 12)) * 100}%` }}
                      ></div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Toggle Settings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Animations</h4>
                      <p className="text-sm text-gray-600">Enable smooth transitions</p>
                    </div>
                    <Button
                      variant={animationsEnabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => setAnimationsEnabled(!animationsEnabled)}
                    >
                      {animationsEnabled ? 'On' : 'Off'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Sound Effects</h4>
                      <p className="text-sm text-gray-600">Audio feedback for actions</p>
                    </div>
                    <Button
                      variant={soundEnabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSoundEnabled(!soundEnabled)}
                    >
                      {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Accessibility Tab */}
          <TabsContent value="accessibility" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Accessibility Features</h2>
              <Button variant="outline" className="gap-2">
                <Settings className="h-4 w-4" />
                Advanced Settings
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {accessibilityFeatures.map((feature) => (
                <Card key={feature.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                        feature.enabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {feature.icon}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                          <Button
                            variant={feature.enabled ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              // Toggle feature logic would go here
                            }}
                          >
                            {feature.enabled ? 'Enabled' : 'Enable'}
                          </Button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                        <Badge variant="outline" className="capitalize">
                          {feature.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Accessibility Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common accessibility adjustments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="h-16 flex-col gap-2">
                    <Type className="h-5 w-5" />
                    Increase Text Size
                  </Button>
                  <Button variant="outline" className="h-16 flex-col gap-2">
                    <Contrast className="h-5 w-5" />
                    High Contrast
                  </Button>
                  <Button variant="outline" className="h-16 flex-col gap-2">
                    <MousePointer className="h-5 w-5" />
                    Reduce Motion
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Keyboard Shortcuts Tab */}
          <TabsContent value="shortcuts" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Keyboard Shortcuts</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Shortcuts
                </Button>
                <Button variant="outline" size="sm">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset All
                </Button>
              </div>
            </div>

            {/* Shortcuts by Category */}
            <div className="space-y-6">
              {['navigation', 'actions', 'editing', 'views'].map((category) => (
                <Card key={category} className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="capitalize">{category} Shortcuts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {keyboardShortcuts
                        .filter(shortcut => shortcut.category === category)
                        .map((shortcut) => (
                          <div key={shortcut.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900">{shortcut.action}</h4>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                {shortcut.keys.map((key, index) => (
                                  <React.Fragment key={index}>
                                    {index > 0 && <span className="text-gray-400">+</span>}
                                    {renderKeyboardKey(key)}
                                  </React.Fragment>
                                ))}
                              </div>
                              {shortcut.customizable && (
                                <Button variant="outline" size="sm">
                                  Customize
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Keyboard Navigation Help */}
            <Card className="shadow-lg border-0 bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-500" />
                  Keyboard Navigation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">General Navigation</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Use Tab to move between elements</li>
                      <li>• Use Shift+Tab to move backwards</li>
                      <li>• Use Enter or Space to activate buttons</li>
                      <li>• Use Escape to close dialogs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Advanced Tips</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Hold Ctrl for multiple selections</li>
                      <li>• Use arrow keys in lists and menus</li>
                      <li>• Type to search in dropdown menus</li>
                      <li>• Use F6 to cycle between page sections</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Productivity Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Productivity Insights & Coaching</h2>
              <Button variant="outline" className="gap-2">
                <Settings className="h-4 w-4" />
                Insight Settings
              </Button>
            </div>

            {/* Insights List */}
            <div className="space-y-4">
              {productivityInsights.map((insight) => (
                <Card key={insight.id} className={`shadow-lg border-2 ${getInsightColor(insight.type)}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {getInsightIcon(insight.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="capitalize">
                              {insight.impact} impact
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {insight.category}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4">{insight.description}</p>
                        
                        <div className="flex gap-2">
                          <Button size="sm">Apply Suggestion</Button>
                          <Button variant="outline" size="sm">Learn More</Button>
                          <Button variant="outline" size="sm">Dismiss</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Coaching Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Performance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Focus Score</span>
                        <span>87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Time Management</span>
                        <span>92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Work-Life Balance</span>
                        <span>74%</span>
                      </div>
                      <Progress value={74} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    Weekly Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="flex-1">Complete 40 hours of focused work</span>
                      <Badge className="bg-green-100 text-green-700">Done</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-blue-500" />
                      <span className="flex-1">Take breaks every 90 minutes</span>
                      <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Target className="h-5 w-5 text-gray-400" />
                      <span className="flex-1">Limit meetings to 4 hours/day</span>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Language Tab */}
          <TabsContent value="language" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Language & Localization</h2>
              <Badge variant="outline">
                Current: {languages.find(l => l.code === selectedLanguage)?.name}
              </Badge>
            </div>

            {/* Language Selection */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Select Language</CardTitle>
                <CardDescription>Choose your preferred language for the interface</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {languages.map((language) => (
                    <Card 
                      key={language.code}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedLanguage === language.code ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                      }`}
                      onClick={() => setSelectedLanguage(language.code)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{language.flag}</span>
                          <div>
                            <h3 className="font-medium">{language.name}</h3>
                            <p className="text-sm text-gray-500">{language.code.toUpperCase()}</p>
                          </div>
                          {selectedLanguage === language.code && (
                            <Check className="h-5 w-5 text-blue-500 ml-auto" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Regional Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Regional Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Date Format
                    </label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>MM/DD/YYYY (US)</option>
                      <option>DD/MM/YYYY (EU)</option>
                      <option>YYYY-MM-DD (ISO)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Time Format
                    </label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>12-hour (AM/PM)</option>
                      <option>24-hour</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Currency
                    </label>
                    <select className="w-full p-2 border border-gray-300 rounded-lg">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                      <option>JPY (¥)</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Translation Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Interface Translation</span>
                        <span>100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Help Documentation</span>
                        <span>85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Email Templates</span>
                        <span>92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">
                        <Info className="h-4 w-4 inline mr-1" />
                        Some features may display in English until translation is complete.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default PersonalizationPage 