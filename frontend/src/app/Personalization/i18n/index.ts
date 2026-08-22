import { en } from './translations/en'
import { ru } from './translations/ru'

export type TranslationKeys = typeof en
export type SupportedLanguage = 'en' | 'ru'

export const translations: Record<SupportedLanguage, TranslationKeys> = {
  en,
  ru,
}

type Tree = Record<string, unknown>

function countLeaves(base: Tree, target: Tree): { total: number; translated: number } {
  let total = 0
  let translated = 0

  for (const [key, baseValue] of Object.entries(base)) {
    const targetValue = target?.[key]

    if (typeof baseValue === 'string') {
      total++
      if (typeof targetValue === 'string' && targetValue !== baseValue) translated++
    } else if (baseValue && typeof baseValue === 'object') {
      const nested = countLeaves(baseValue as Tree, (targetValue ?? {}) as Tree)
      total += nested.total
      translated += nested.translated
    }
  }

  return { total, translated }
}

// every locale is typed against en so the keys always line up. what actualy varies is whether a
// string got translated or was left sitting on the english original, so thats what we count.
export function translationCoverage(lang: SupportedLanguage): number {
  if (lang === 'en') return 100

  const { total, translated } = countLeaves(translations.en, translations[lang])
  return total ? Math.round((translated / total) * 100) : 0
}
