import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Check, Info } from 'lucide-react'
import { Language } from '../types'
import { DATE_FORMATS, TIME_FORMATS, CURRENCIES, TRANSLATION_STATUS } from '../constants'
import { getLanguageCardClasses, isLanguageSelected } from '../utils'
import { useTranslation } from '../i18n/TranslationContext'

interface LanguageSettingsProps {
  languages: Language[]
  selectedLanguage: string
  onLanguageSelect: (languageCode: string) => void
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
}

// Language selection card
const LanguageCard: React.FC<{
  language: Language
  isSelected: boolean
  onSelect: () => void
}> = ({ language, isSelected, onSelect }) => (
  <Card
    className={getLanguageCardClasses(isSelected)}
    onClick={onSelect}
  >
    <CardContent className="p-4">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{language.flag}</span>
        <div>
          <h3 className="font-medium">{language.name}</h3>
          <p className="text-sm text-gray-500">{language.code.toUpperCase()}</p>
        </div>
        {isSelected && <Check className="h-5 w-5 text-blue-500 ml-auto" />}
      </div>
    </CardContent>
  </Card>
)

// Dropdown selector for regional settings
const RegionalSettingDropdown: React.FC<{
  label: string
  options: readonly { value: string; label: string }[]
}> = ({ label, options }) => (
  <div>
    <label className="text-sm font-medium text-gray-700 mb-2 block">
      {label}
    </label>
    <select className="w-full p-2 border border-gray-300 rounded-lg">
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
)

// Translation progress bar
const TranslationProgress: React.FC<{
  label: string
  percentage: number
}> = ({ label, percentage }) => (
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <Progress value={percentage} className="h-2" />
  </div>
)

const RegionalSettingsCard: React.FC<{
  backgroundColor: string
  primaryColor: string
  labels: { title: string; dateFormat: string; timeFormat: string; currency: string }
}> = ({ backgroundColor, primaryColor, labels }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle style={{ color: primaryColor }}>{labels.title}</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <RegionalSettingDropdown label={labels.dateFormat} options={DATE_FORMATS} />
      <RegionalSettingDropdown label={labels.timeFormat} options={TIME_FORMATS} />
      <RegionalSettingDropdown label={labels.currency} options={CURRENCIES} />
    </CardContent>
  </Card>
)

const TranslationStatusCard: React.FC<{
  backgroundColor: string
  primaryColor: string
  accentColor: string
  labels: {
    title: string
    interface: string
    documentation: string
    emailTemplates: string
    note: string
  }
}> = ({ backgroundColor, primaryColor, accentColor, labels }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle style={{ color: primaryColor }}>{labels.title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <TranslationProgress
          label={labels.interface}
          percentage={TRANSLATION_STATUS.INTERFACE}
        />
        <TranslationProgress
          label={labels.documentation}
          percentage={TRANSLATION_STATUS.DOCUMENTATION}
        />
        <TranslationProgress
          label={labels.emailTemplates}
          percentage={TRANSLATION_STATUS.EMAIL_TEMPLATES}
        />

        <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: `${accentColor}15` }}>
          <p className="text-sm" style={{ color: primaryColor }}>
            <Info className="h-4 w-4 inline mr-1" />
            {labels.note}
          </p>
        </div>
      </div>
    </CardContent>
  </Card>
)

const LanguageSettings: React.FC<LanguageSettingsProps> = ({
  languages,
  selectedLanguage,
  onLanguageSelect,
  themeColors
}) => {
  const { t } = useTranslation()
  const currentLanguage = languages.find(l => l.code === selectedLanguage)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.headers.languageLocalization}
        </h2>
        <Badge variant="outline" style={{ borderColor: themeColors.accent, color: themeColors.accent }}>
          {t.labels.current}: {currentLanguage?.name}
        </Badge>
      </div>

      <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
        <CardHeader>
          <CardTitle style={{ color: themeColors.primary }}>{t.headers.selectLanguage}</CardTitle>
          <CardDescription style={{ color: themeColors.secondary }}>
            {t.messages.chooseLanguage}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {languages.map((language) => (
              <LanguageCard
                key={language.code}
                language={language}
                isSelected={isLanguageSelected(language.code, selectedLanguage)}
                onSelect={() => onLanguageSelect(language.code)}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RegionalSettingsCard
          backgroundColor={themeColors.background}
          primaryColor={themeColors.primary}
          labels={{
            title: t.headers.regionalSettings,
            dateFormat: t.labels.dateFormat,
            timeFormat: t.labels.timeFormat,
            currency: t.labels.currency,
          }}
        />
        <TranslationStatusCard
          backgroundColor={themeColors.background}
          primaryColor={themeColors.primary}
          accentColor={themeColors.accent}
          labels={{
            title: t.headers.translationStatus,
            interface: t.labels.interfaceTranslation,
            documentation: t.labels.helpDocumentation,
            emailTemplates: t.labels.emailTemplates,
            note: t.messages.translationNote,
          }}
        />
      </div>
    </div>
  )
}

export default LanguageSettings
