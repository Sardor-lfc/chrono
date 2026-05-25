import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Trash2 } from 'lucide-react'
import { getTextColor, getSubtextColor } from '../../utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface DataExportCardProps {
  onExportData: () => void
  onDeleteAccount: () => void
  themeColors: ThemeColors
}

export function DataExportCard({ onExportData, onDeleteAccount, themeColors }: DataExportCardProps) {
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle>{t.settings.dataPrivacy.dataExport}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="p-4 rounded-lg transition-colors"
          style={{
            backgroundColor: `${themeColors.primary}15`,
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: `${themeColors.primary}30`
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <Download className="h-5 w-5" style={{ color: themeColors.primary }} />
            <div>
              <p className="font-medium" style={{ color: textColor }}>{t.settings.dataPrivacy.exportYourData}</p>
              <p className="text-sm" style={{ color: subtextColor }}>{t.settings.dataPrivacy.exportYourDataDesc}</p>
            </div>
          </div>
          <Button
            onClick={onExportData}
            className="w-full hover:opacity-90"
            style={{ backgroundColor: themeColors.primary, color: '#fff' }}
          >
            <Download className="h-4 w-4 mr-2" />
            {t.settings.dataPrivacy.exportData}
          </Button>
        </div>

        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center gap-3 mb-3">
            <Trash2 className="h-5 w-5 text-red-600" />
            <div>
              <p className="font-medium text-red-800">{t.settings.dataPrivacy.deleteAccount}</p>
              <p className="text-sm text-red-600">{t.settings.dataPrivacy.deleteAccountDesc}</p>
            </div>
          </div>
          <Button variant="destructive" onClick={onDeleteAccount} className="w-full">
            <Trash2 className="h-4 w-4 mr-2" />
            {t.settings.dataPrivacy.deleteAccount}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
