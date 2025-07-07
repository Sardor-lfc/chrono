import { Coffee, Target, Users, Trophy, Shield, Zap } from 'lucide-react'
import { Achievement } from '../types'

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Early Bird',
    description: 'Start work before 8 AM for 7 consecutive days',
    icon: <Coffee className="h-6 w-6" />,
    category: 'consistency',
    rarity: 'common',
    progress: 7,
    maxProgress: 7,
    unlocked: true,
    unlockedDate: '2024-01-15',
    points: 100
  },
  {
    id: '2',
    title: 'Focus Master',
    description: 'Complete 25 Pomodoro sessions in a week',
    icon: <Target className="h-6 w-6" />,
    category: 'productivity',
    rarity: 'rare',
    progress: 25,
    maxProgress: 25,
    unlocked: true,
    unlockedDate: '2024-01-20',
    points: 250
  },
  {
    id: '3',
    title: 'Team Player',
    description: 'Collaborate on 10 different projects',
    icon: <Users className="h-6 w-6" />,
    category: 'collaboration',
    rarity: 'epic',
    progress: 8,
    maxProgress: 10,
    unlocked: false,
    points: 500
  },
  {
    id: '4',
    title: 'Milestone Crusher',
    description: 'Complete 100 project milestones',
    icon: <Trophy className="h-6 w-6" />,
    category: 'milestone',
    rarity: 'legendary',
    progress: 87,
    maxProgress: 100,
    unlocked: false,
    points: 1000
  },
  {
    id: '5',
    title: 'Night Owl',
    description: 'Work past 10 PM for 5 consecutive days',
    icon: <Shield className="h-6 w-6" />,
    category: 'consistency',
    rarity: 'common',
    progress: 3,
    maxProgress: 5,
    unlocked: false,
    points: 75
  },
  {
    id: '6',
    title: 'Speed Demon',
    description: 'Complete tasks 20% faster than estimated',
    icon: <Zap className="h-6 w-6" />,
    category: 'productivity',
    rarity: 'rare',
    progress: 12,
    maxProgress: 20,
    unlocked: false,
    points: 300
  }
] 