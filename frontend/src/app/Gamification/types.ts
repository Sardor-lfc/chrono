import React from 'react'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  category: 'productivity' | 'consistency' | 'collaboration' | 'milestone'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  progress: number
  maxProgress: number
  unlocked: boolean
  unlockedDate?: string
  points: number
}

export interface Challenge {
  id: string
  title: string
  description: string
  type: 'daily' | 'weekly' | 'monthly'
  progress: number
  target: number
  reward: string
  difficulty: 'easy' | 'medium' | 'hard'
  expiresIn: string
  participants: number
} 