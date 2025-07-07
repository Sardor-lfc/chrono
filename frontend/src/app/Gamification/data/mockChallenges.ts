import { Challenge } from '../types'

export const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Deep Focus Week',
    description: 'Complete 40 hours of focused work this week',
    type: 'weekly',
    progress: 28,
    target: 40,
    reward: '500 XP + Focus Master Badge',
    difficulty: 'medium',
    expiresIn: '3 days',
    participants: 24
  },
  {
    id: '2',
    title: 'Meeting Minimizer',
    description: 'Keep meetings under 30 minutes today',
    type: 'daily',
    progress: 3,
    target: 5,
    reward: '100 XP + Efficiency Badge',
    difficulty: 'easy',
    expiresIn: '8 hours',
    participants: 12
  },
  {
    id: '3',
    title: 'Project Marathon',
    description: 'Complete 5 different projects this month',
    type: 'monthly',
    progress: 2,
    target: 5,
    reward: '1000 XP + Marathon Runner Badge',
    difficulty: 'hard',
    expiresIn: '18 days',
    participants: 8
  }
] 