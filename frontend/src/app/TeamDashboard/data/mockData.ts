import { TeamMember, TeamProject } from '../types'

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    firstName: 'Sarah',
    email: 'sarah.chen@company.com',
    teamOfWork: 'design',
    dateAdded: '2024-01-15',
    avatar: '/api/placeholder/32/32',
    status: 'active',
    currentTask: 'UI Design for Dashboard',
    hoursToday: 6.5,
    workload: 85
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    firstName: 'Marcus',
    email: 'marcus.rodriguez@company.com',
    teamOfWork: 'backend',
    dateAdded: '2024-01-10',
    avatar: '/api/placeholder/32/32',
    status: 'break',
    currentTask: 'API Integration',
    hoursToday: 4.2,
    workload: 70
  },
  {
    id: '3',
    name: 'Emily Watson',
    firstName: 'Emily',
    email: 'emily.watson@company.com',
    teamOfWork: 'backend',
    dateAdded: '2024-01-20',
    avatar: '/api/placeholder/32/32',
    status: 'active',
    currentTask: 'Database Optimization',
    hoursToday: 7.8,
    workload: 95
  },
  {
    id: '4',
    name: 'David Kim',
    firstName: 'David',
    email: 'david.kim@company.com',
    teamOfWork: 'frontend',
    dateAdded: '2024-01-05',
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