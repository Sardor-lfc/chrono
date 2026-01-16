import { en } from './translations/en'
import { ru } from './translations/ru'

export type TranslationKeys = typeof en
export type SupportedLanguage = 'en' | 'ru'

export const translations: Record<SupportedLanguage, TranslationKeys> = {
  en,
  ru,
}
