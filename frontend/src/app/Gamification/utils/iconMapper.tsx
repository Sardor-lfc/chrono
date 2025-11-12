"use client"

import React from 'react'
import {
  Award,
  Coffee,
  Flame,
  MoonStar,
  Sun,
  Target,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  coffee: Coffee,
  flame: Flame,
  'moon-star': MoonStar,
  sun: Sun,
  target: Target,
  trophy: Trophy,
  users: Users,
  zap: Zap,
}

export const getIcon = (iconKey: string | undefined, className = 'h-6 w-6') => {
  const IconComponent = iconKey && iconMap[iconKey] ? iconMap[iconKey] : Award
  return <IconComponent className={className} />
}

