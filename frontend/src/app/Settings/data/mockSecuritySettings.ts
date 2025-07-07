import { SecuritySettings } from '../types'

export const mockSecuritySettings: SecuritySettings = {
  twoFactorEnabled: true,
  passwordLastChanged: '2024-01-10T14:20:00Z',
  loginAlerts: true,
  deviceTrust: true,
  sessionTimeout: 30,
  activeSessions: [
    {
      id: '1',
      device: 'Windows Desktop',
      browser: 'Chrome 120.0',
      location: 'New York, NY',
      ipAddress: '192.168.1.100',
      lastActive: '2024-01-20T10:30:00Z',
      isCurrent: true
    },
    {
      id: '2',
      device: 'iPhone 14',
      browser: 'Safari Mobile',
      location: 'New York, NY',
      ipAddress: '192.168.1.101',
      lastActive: '2024-01-20T09:45:00Z',
      isCurrent: false
    },
    {
      id: '3',
      device: 'MacBook Pro',
      browser: 'Firefox 121.0',
      location: 'New York, NY',
      ipAddress: '192.168.1.102',
      lastActive: '2024-01-19T18:22:00Z',
      isCurrent: false
    }
  ]
} 