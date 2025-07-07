import { TeamSettings } from '../types'

export const mockTeamSettings: TeamSettings = {
  isAdmin: true,
  permissions: {
    addMembers: true,
    removeMembers: true,
    manageProjects: true,
    viewReports: true,
    manageSettings: true
  },
  teamSize: 8,
  invitations: [
    {
      id: 'inv-001',
      email: 'sarah.johnson@example.com',
      role: 'member',
      status: 'pending',
      sentDate: '2024-01-18T10:30:00Z',
      expiryDate: '2024-01-25T10:30:00Z'
    },
    {
      id: 'inv-002',
      email: 'mike.wilson@example.com',
      role: 'admin',
      status: 'pending',
      sentDate: '2024-01-19T14:15:00Z',
      expiryDate: '2024-01-26T14:15:00Z'
    },
    {
      id: 'inv-003',
      email: 'lisa.chen@example.com',
      role: 'viewer',
      status: 'expired',
      sentDate: '2024-01-10T09:00:00Z',
      expiryDate: '2024-01-17T09:00:00Z'
    }
  ]
} 