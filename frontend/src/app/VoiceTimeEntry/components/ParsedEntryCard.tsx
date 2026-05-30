import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, Calendar, Tag, Check, X } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { ParsedTimeEntry } from '@/lib/api/voice/voiceApi'

interface ParsedEntryCardProps {
  entry: ParsedTimeEntry
  isSaving: boolean
  onConfirm: () => void
  onDiscard: () => void
}

const ParsedEntryCard: React.FC<ParsedEntryCardProps> = ({ entry, isSaving, onConfirm, onDiscard }) => {
  const { themeColors } = useTheme()

  return (
    <Card className="max-w-2xl mx-auto border-2" style={{
      backgroundColor: `${themeColors.primary}08`,
      borderColor: themeColors.primary
    }}>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="font-semibold text-sm sm:text-base" style={{ color: themeColors.primary }}>
            Ready to log this?
          </p>
          {!entry.matchedExisting && (
            <Badge className="text-[10px] border" style={{
              backgroundColor: `${themeColors.accent}15`,
              color: themeColors.accent,
              borderColor: themeColors.accent
            }}>
              New category
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <Detail icon={Tag} label="Category" value={entry.category} color={themeColors.primary} muted={themeColors.secondary} />
          <Detail icon={Clock} label="Time" value={`${entry.startTime} – ${entry.endTime} (${entry.hours}h)`} color={themeColors.primary} muted={themeColors.secondary} />
          <Detail icon={Calendar} label="Date" value={entry.date} color={themeColors.primary} muted={themeColors.secondary} />
        </div>

        {entry.note && (
          <p className="text-xs italic mb-4" style={{ color: themeColors.secondary }}>
            Note: {entry.note}
          </p>
        )}

        <div className="flex gap-3">
          <Button
            onClick={onConfirm}
            disabled={isSaving}
            className="flex-1"
            style={{ backgroundColor: themeColors.primary, color: 'white' }}
          >
            <Check className="h-4 w-4 mr-1" />
            {isSaving ? 'Saving...' : 'Confirm and log'}
          </Button>
          <Button
            variant="outline"
            onClick={onDiscard}
            disabled={isSaving}
            style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
          >
            <X className="h-4 w-4 mr-1" />
            Discard
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

interface DetailProps {
  icon: React.ElementType
  label: string
  value: string
  color: string
  muted: string
}

const Detail: React.FC<DetailProps> = ({ icon: Icon, label, value, color, muted }) => (
  <div className="flex items-start gap-2">
    <Icon className="h-4 w-4 mt-0.5 shrink-0" style={{ color: muted }} />
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wide" style={{ color: muted }}>{label}</p>
      <p className="text-sm font-medium truncate" style={{ color }}>{value}</p>
    </div>
  </div>
)

export default ParsedEntryCard
