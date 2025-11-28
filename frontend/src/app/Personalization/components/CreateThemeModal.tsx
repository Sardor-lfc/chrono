import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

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
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Custom Theme</DialogTitle>
          <DialogDescription>
            Choose your custom colors to create a new theme
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Theme Name */}
          <div className="space-y-2">
            <Label htmlFor="theme-name">Theme Name *</Label>
            <Input
              id="theme-name"
              placeholder="e.g., My Custom Theme"
              value={themeName}
              onChange={(e) => setThemeName(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Brief description of your theme"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Color Pickers */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primary">Primary Color</Label>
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
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondary">Secondary Color</Label>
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
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background">Background Color</Label>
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
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accent">Accent Color</Label>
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
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div
              className="h-20 rounded-lg border-2 p-3 flex items-center gap-2"
              style={{ backgroundColor: backgroundColor }}
            >
              <div className="h-4 w-8 rounded" style={{ backgroundColor: primaryColor }} />
              <div className="h-4 w-6 rounded" style={{ backgroundColor: secondaryColor }} />
              <div className="h-4 w-4 rounded" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!themeName.trim()}>
            Create Theme
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default CreateThemeModal
