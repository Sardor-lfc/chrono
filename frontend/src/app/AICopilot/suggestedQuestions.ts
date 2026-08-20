import { SuggestedQuestion } from './types'

// these are just UI suggestions, not mock data
// they help users know what to ask the AI
export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: '1',
    text: 'Which projects are at risk of going over budget?',
    category: 'projects',
    icon: '🎯'
  },
  {
    id: '2',
    text: "Who's overloaded on the team right now?",
    category: 'team',
    icon: '👥'
  },
  {
    id: '3',
    text: 'What should I focus on today?',
    category: 'tasks',
    icon: '✅'
  },
  {
    id: '4',
    text: 'Give me a summary of all active projects',
    category: 'analytics',
    icon: '📊'
  },
  {
    id: '5',
    text: 'Which tasks are currently in progress?',
    category: 'tasks',
    icon: '🚧'
  },
  {
    id: '6',
    text: 'How is the team workload distributed?',
    category: 'team',
    icon: '⚖️'
  }
]
