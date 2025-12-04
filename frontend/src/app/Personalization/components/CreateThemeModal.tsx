import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useTheme } from '@/contexts/ThemeContext'

interface CreateThemeModalProps {
  isOpen: boolean
  onClose: () => void
  onCreateTheme: (theme: {
    name: string
    description: string
    primary: string
    secondary: string
    background: string
    accent: string
  }) => void
}

const CreateThemeModal: React.FC<CreateThemeModalProps> = ({ isOpen, onClose, onCreateTheme }) => {
  const { themeColors } = useTheme()
  const [themeName, setThemeName] = useState('')
  const [description, setDescription] = useState('')
  const [primaryColor, setPrimaryColor] = useState('#3B82F6')
  const [secondaryColor, setSecondaryColor] = useState('#64748B')
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF')
  const [accentColor, setAccentColor] = useState('#10B981')

  const handleSubmit = () => {
    if (!themeName.trim()) {
      return
    }

    onCreateTheme({
      name: themeName,
      description: description || 'Custom theme',
      primary: primaryColor,
      secondary: secondaryColor,
      background: backgroundColor,
      accent: accentColor
    })

    // reset form
    setThemeName('')
    setDescription('')
    setPrimaryColor('#3B82F6')
    setSecondaryColor('#64748B')
    setBackgroundColor('#FFFFFF')
    setAccentColor('#10B981')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]" style={{ backgroundColor: themeColors.background, borderColor: themeColors.primary }}>
        <DialogHeader>
          <DialogTitle style={{ color: themeColors.primary }}>Create Custom Theme</DialogTitle>
          <DialogDescription style={{ color: themeColors.secondary }}>
            Choose your custom colors to create a new theme
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Theme Name */}
          <div className="space-y-2">
            <Label htmlFor="theme-name" style={{ color: themeColors.primary }}>Theme Name *</Label>
            <Input
              id="theme-name"
              placeholder="e.g., My Custom Theme"
              value={themeName}
              onChange={(e) => setThemeName(e.target.value)}
              style={{ borderColor: themeColors.secondary }}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" style={{ color: themeColors.primary }}>Description</Label>
            <Input
              id="description"
              placeholder="Brief description of your theme"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ borderColor: themeColors.secondary }}
            />
          </div>

          {/* Color Pickers */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primary" style={{ color: themeColors.primary }}>Primary Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  id="primary"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-10 w-16 rounded border cursor-pointer"
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="flex-1"
                  style={{ borderColor: themeColors.secondary }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondary" style={{ color: themeColors.primary }}>Secondary Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  id="secondary"
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="h-10 w-16 rounded border cursor-pointer"
                />
                <Input
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="flex-1"
                  style={{ borderColor: themeColors.secondary }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background" style={{ color: themeColors.primary }}>Background Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  id="background"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="h-10 w-16 rounded border cursor-pointer"
                />
                <Input
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="flex-1"
                  style={{ borderColor: themeColors.secondary }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accent" style={{ color: themeColors.primary }}>Accent Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  id="accent"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-10 w-16 rounded border cursor-pointer"
                />
                <Input
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="flex-1"
                  style={{ borderColor: themeColors.secondary }}
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label style={{ color: themeColors.primary }}>Preview</Label>
            <div
              className="h-20 rounded-lg border-2 p-3 flex items-center gap-2"
              style={{ backgroundColor: backgroundColor, borderColor: themeColors.secondary }}
            >
              <div className="h-4 w-8 rounded" style={{ backgroundColor: primaryColor }} />
              <div className="h-4 w-6 rounded" style={{ backgroundColor: secondaryColor }} />
              <div className="h-4 w-4 rounded" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!themeName.trim()} style={{ backgroundColor: themeColors.primary, color: 'white' }}>
            Create Theme
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default CreateThemeModal
