import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, RotateCcw, Check, Minus, Volume2, VolumeX } from 'lucide-react'
import { Theme } from '../types'

interface ThemeCustomizationProps {
  themes: Theme[]
  selectedTheme: string
  fontSize: number
  animationsEnabled: boolean
  soundEnabled: boolean
  onThemeSelect: (themeId: string) => void
  onFontSizeChange: (fontSize: number) => void
  onAnimationsToggle: () => void
  onSoundToggle: () => void
}

const ThemeCustomization: React.FC<ThemeCustomizationProps> = ({
  themes,
  selectedTheme,
  fontSize,
  animationsEnabled,
  soundEnabled,
  onThemeSelect,
  onFontSizeChange,
  onAnimationsToggle,
  onSoundToggle
}) => {
  return (
    <div className="space-y-6">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <Card 
            key={theme.id} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTheme === theme.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
            }`}
            onClick={() => onThemeSelect(theme.id)}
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

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Additional Theme Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Font Size: {fontSize}px
            </label>
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onFontSizeChange(Math.max(12, fontSize - 2))}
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
                onClick={() => onFontSizeChange(Math.min(24, fontSize + 2))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium">Animations</h4>
                <p className="text-sm text-gray-600">Enable smooth transitions</p>
              </div>
              <Button
                variant={animationsEnabled ? "default" : "outline"}
                size="sm"
                onClick={onAnimationsToggle}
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
                onClick={onSoundToggle}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ThemeCustomization 