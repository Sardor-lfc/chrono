"use client"

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef } from 'react'
import { translations, TranslationKeys, SupportedLanguage } from './index'
import {
  getUserThemePreference,
  saveUserThemePreference,
  ThemePreference
} from '@/services/themePreferenceService'

interface TranslationContextType {
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => void
  t: TranslationKeys
  isLoading: boolean
}

const TranslationContext = createContext<TranslationContextType | null>(null)

interface TranslationProviderProps {
  children: React.ReactNode
  userEmail?: string
  defaultLanguage?: SupportedLanguage
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({
  children,
  userEmail,
  defaultLanguage = 'en',
}) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(defaultLanguage)
  const [isLoading, setIsLoading] = useState(!!userEmail)
  const loadedForUserRef = useRef<string | null>(null)
  const preferenceRef = useRef<ThemePreference | null>(null)
  const isSavingRef = useRef(false)

  // load language preference from database
  useEffect(() => {
    const loadLanguagePreference = async () => {
      if (!userEmail) {
        setIsLoading(false)
        return
      }

      if (loadedForUserRef.current === userEmail) {
        return
      }

      loadedForUserRef.current = userEmail

      try {
        const prefs = await getUserThemePreference(userEmail)
        preferenceRef.current = prefs

        const savedLang = prefs.language as SupportedLanguage
        if (savedLang && translations[savedLang]) {
          setLanguageState(savedLang)
        }
      } catch (err) {
        // use default
      } finally {
        setIsLoading(false)
      }
    }

    loadLanguagePreference()
  }, [userEmail])

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setLanguageState(lang)

    // save to database if user is logged in
    if (userEmail && preferenceRef.current && !isSavingRef.current) {
      isSavingRef.current = true
      saveUserThemePreference({
        ...preferenceRef.current,
        userEmail,
        language: lang,
      }).then(() => {
        if (preferenceRef.current) {
          preferenceRef.current.language = lang
        }
      }).catch(() => {
        // silently fail
      }).finally(() => {
        isSavingRef.current = false
      })
    }
  }, [userEmail])

  const t = useMemo(() => translations[language], [language])

  const value = useMemo(
    () => ({ language, setLanguage, t, isLoading }),
    [language, setLanguage, t, isLoading]
  )

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  )
}

export const useTranslation = (): TranslationContextType => {
  const ctx = useContext(TranslationContext)
  if (!ctx) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return ctx
}
