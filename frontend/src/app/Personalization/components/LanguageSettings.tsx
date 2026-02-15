import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Check, Info, ChevronDown } from 'lucide-react'
import { Language } from '../types'
import { DATE_FORMATS, TIME_FORMATS, CURRENCIES, TRANSLATION_STATUS } from '../constants'
import { isLanguageSelected } from '../utils'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface LanguageSettingsProps {
  languages: Language[]
  selectedLanguage: string
  onLanguageSelect: (languageCode: string) => void
  themeColors: ThemeColors
}

const LangCard: React.FC<{
  language: Language
  isSelected: boolean
  onSelect: () => void
  accentColor: string
  borderColor: string
}> = ({ language, isSelected, onSelect, accentColor, borderColor }) => (
  <button
    onClick={onSelect}
    className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left w-full ${
      isSelected ? 'shadow-sm' : 'hover:shadow-sm'
    }`}
    style={{
      borderColor: isSelected ? accentColor : borderColor,
      backgroundColor: isSelected ? `${accentColor}08` : 'transparent',
    }}
  >
    <span className="text-2xl">{language.flag}</span>
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-900">{language.name}</p>
      <p className="text-xs text-gray-400 uppercase">{language.code}</p>
    </div>
    {isSelected && (
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center"
        style={{ backgroundColor: accentColor }}
      >
        <Check className="h-3.5 w-3.5 text-white" />
      </div>
    )}
  </button>
)

const SelectField: React.FC<{
  label: string
  options: readonly { value: string; label: string }[]
  borderColor: string
}> = ({ label, options, borderColor }) => (
  <div>
    <label className="text-sm font-medium text-gray-700 mb-1.5 block">{label}</label>
    <div className="relative">
      <select
        className="w-full appearance-none px-3 py-2.5 pr-9 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-offset-1"
        style={{ borderColor }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
    </div>
  </div>
)

const TranslationBar: React.FC<{
  label: string
  pct: number
  color: string
}> = ({ label, pct, color }) => (
  <div>
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm font-medium" style={{ color }}>{pct}%</span>
    </div>
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  </div>
)

const LanguageSettings: React.FC<LanguageSettingsProps> = ({
  languages,
  selectedLanguage,
  onLanguageSelect,
  themeColors,
}) => {
  const { t } = useTranslation()
  const currentLang = languages.find(l => l.code === selectedLanguage)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {t.headers.languageLocalization}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Set your preferred language and regional formats</p>
        </div>
        {currentLang && (
          <Badge
            variant="outline"
            className="self-start sm:self-auto"
            style={{ borderColor: themeColors.accent, color: themeColors.accent }}
          >
            {t.labels.current}: {currentLang.name}
          </Badge>
        )}
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3" style={{ color: themeColors.primary }}>
          {t.headers.selectLanguage}
        </h3>
        <p className="text-xs text-gray-500 mb-4">{t.messages.chooseLanguage}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {languages.map((lang) => (
            <LangCard
              key={lang.code}
              language={lang}
              isSelected={isLanguageSelected(lang.code, selectedLanguage)}
              onSelect={() => onLanguageSelect(lang.code)}
              accentColor={themeColors.accent}
              borderColor={themeColors.border}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-xl border p-5"
          style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: themeColors.primary }}>
            {t.headers.regionalSettings}
          </h3>
          <div className="space-y-4">
            <SelectField label={t.labels.dateFormat} options={DATE_FORMATS} borderColor={themeColors.border} />
            <SelectField label={t.labels.timeFormat} options={TIME_FORMATS} borderColor={themeColors.border} />
            <SelectField label={t.labels.currency} options={CURRENCIES} borderColor={themeColors.border} />
          </div>
        </div>

        <div
          className="rounded-xl border p-5"
          style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: themeColors.primary }}>
            {t.headers.translationStatus}
          </h3>
          <div className="space-y-4">
            <TranslationBar
              label={t.labels.interfaceTranslation}
              pct={TRANSLATION_STATUS.INTERFACE}
              color="#10b981"
            />
            <TranslationBar
              label={t.labels.helpDocumentation}
              pct={TRANSLATION_STATUS.DOCUMENTATION}
              color="#3b82f6"
            />
            <TranslationBar
              label={t.labels.emailTemplates}
              pct={TRANSLATION_STATUS.EMAIL_TEMPLATES}
              color="#8b5cf6"
            />
          </div>

          <div
            className="mt-5 flex items-start gap-2 p-3 rounded-lg text-sm"
            style={{ backgroundColor: `${themeColors.accent}08`, color: themeColors.primary }}
          >
            <Info className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: themeColors.accent }} />
            <span className="text-xs text-gray-600">{t.messages.translationNote}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LanguageSettings
