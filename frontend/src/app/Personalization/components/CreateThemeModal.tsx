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
    cardBg: string
    border: string
  }) => void
}

function deriveThemeColors(bg: string): { cardBg: string; border: string } {
  const hex = bg.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  const lum = 0.299 * r + 0.587 * g + 0.114 * b

  if (lum < 128) {
    const l = (v: number, a: number) => Math.min(255, v + a)
    const cardBg = `#${l(r, 30).toString(16).padStart(2, '0')}${l(g, 30).toString(16).padStart(2, '0')}${l(b, 30).toString(16).padStart(2, '0')}`
    const border = `#${l(r, 50).toString(16).padStart(2, '0')}${l(g, 50).toString(16).padStart(2, '0')}${l(b, 50).toString(16).padStart(2, '0')}`
    return { cardBg, border }
  }

  const d = (v: number, a: number) => Math.max(0, v - a)
  const cardBg = `#${d(r, 8).toString(16).padStart(2, '0')}${d(g, 5).toString(16).padStart(2, '0')}${d(b, 3).toString(16).padStart(2, '0')}`
  const border = `#${d(r, 30).toString(16).padStart(2, '0')}${d(g, 24).toString(16).padStart(2, '0')}${d(b, 15).toString(16).padStart(2, '0')}`
  return { cardBg, border }
}

const ColorField: React.FC<{
  id: string
  label: string
  value: string
  onChange: (v: string) => void
}> = ({ id, label, value, onChange }) => (
  <div>
    <Label htmlFor={id} className="text-xs font-medium text-gray-600 mb-1.5 block">{label}</Label>
    <div className="flex items-center gap-2">
      <div className="relative">
        <input
          type="color"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5"
        />
      </div>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 h-10 text-sm font-mono"
      />
    </div>
  </div>
)

const CreateThemeModal: React.FC<CreateThemeModalProps> = ({ isOpen, onClose, onCreateTheme }) => {
  const { themeColors } = useTheme()
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [primary, setPrimary] = useState('#3B82F6')
  const [secondary, setSecondary] = useState('#64748B')
  const [background, setBackground] = useState('#FFFFFF')
  const [accent, setAccent] = useState('#10B981')

  const handleSubmit = () => {
    if (!name.trim()) return

    const derived = deriveThemeColors(background)
    onCreateTheme({
      name,
      description: desc || 'Custom theme',
      primary,
      secondary,
      background,
      accent,
      cardBg: derived.cardBg,
      border: derived.border,
    })

    setName('')
    setDesc('')
    setPrimary('#3B82F6')
    setSecondary('#64748B')
    setBackground('#FFFFFF')
    setAccent('#10B981')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[480px] p-0 overflow-hidden"
        style={{ backgroundColor: themeColors.background }}
      >
        <div
          className="h-16 flex items-end px-6 pb-3"
          style={{ backgroundColor: background }}
        >
          <div className="flex gap-1.5">
            <div className="w-6 h-6 rounded-full" style={{ backgroundColor: primary }} />
            <div className="w-5 h-5 rounded-full" style={{ backgroundColor: secondary }} />
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>

        <div className="px-6 pt-4 pb-6 space-y-5">
          <div>
            <DialogTitle className="text-lg" style={{ color: themeColors.primary }}>
              Create Custom Theme
            </DialogTitle>
            <DialogDescription className="text-sm mt-1">
              Pick your colors and see a live preview above
            </DialogDescription>
          </div>

          <div className="space-y-3">
            <div>
              <Label htmlFor="theme-name" className="text-xs font-medium text-gray-600 mb-1.5 block">
                Theme Name *
              </Label>
              <Input
                id="theme-name"
                placeholder="e.g., Ocean Night"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10"
              />
            </div>
            <div>
              <Label htmlFor="theme-desc" className="text-xs font-medium text-gray-600 mb-1.5 block">
                Description
              </Label>
              <Input
                id="theme-desc"
                placeholder="Brief description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="h-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <ColorField id="c-primary" label="Primary" value={primary} onChange={setPrimary} />
            <ColorField id="c-secondary" label="Secondary" value={secondary} onChange={setSecondary} />
            <ColorField id="c-bg" label="Background" value={background} onChange={setBackground} />
            <ColorField id="c-accent" label="Accent" value={accent} onChange={setAccent} />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-sm text-gray-500"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!name.trim()}
              className="text-sm"
              style={{ backgroundColor: themeColors.primary, color: 'white' }}
            >
              Create Theme
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CreateThemeModal
