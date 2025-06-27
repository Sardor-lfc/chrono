import { TeamMember, TeamProject } from '../types'

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: '/api/placeholder/32/32',
    status: 'active',
    currentTask: 'UI Design for Dashboard',
    hoursToday: 6.5,
    workload: 85
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    avatar: '/api/placeholder/32/32',
    status: 'break',
    currentTask: 'API Integration',
    hoursToday: 4.2,
    workload: 70
  },
  {
    id: '3',
    name: 'Emily Watson',
    avatar: '/api/placeholder/32/32',
    status: 'active',
    currentTask: 'Database Optimization',
    hoursToday: 7.8,
    workload: 95
  },
  {
    id: '4',
    name: 'David Kim',
    avatar: '/api/placeholder/32/32',
    status: 'offline',
    currentTask: 'Code Review',
    hoursToday: 0,
    workload: 45,
    lastSeen: '2 hours ago'
  }
]

export const activeProjects: TeamProject[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    progress: 75,
    assignedMembers: ['1', '2'],
    priority: 'high',
    dueDate: '2024-02-15'
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    progress: 45,
    assignedMembers: ['3', '4'],
    priority: 'medium',
    dueDate: '2024-03-01'
  }
] 