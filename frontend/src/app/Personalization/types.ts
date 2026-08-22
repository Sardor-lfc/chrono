import React from 'react'

// These are specific to Personalization page, not shared

export interface Theme {
  id: string
  name: string
  description: string
  preview: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
  category: 'light' | 'dark' | 'high-contrast' | 'custom'
}

// whether a feature is on lives in the users saved prefernce, not in this catalogue
export interface AccessibilityFeature {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: 'visual' | 'motor' | 'cognitive' | 'auditory'
}

export interface KeyboardShortcut {
  id: string
  action: string
  keys: string[]
  category: 'navigation' | 'actions' | 'editing' | 'views'
  customizable: boolean
}

export interface ProductivityInsight {
  id: string
  title: string
  description: string
  type: 'tip' | 'warning' | 'achievement' | 'suggestion'
  impact: 'low' | 'medium' | 'high'
  category: 'time' | 'focus' | 'health' | 'efficiency'
}

export interface Language {
  code: string
  name: string
  flag: string
} 