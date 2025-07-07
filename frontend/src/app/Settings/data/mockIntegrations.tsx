import { 
  Calendar, 
  Slack, 
  Mail, 
  Github, 
  Trello, 
  Figma,
  Chrome,
  Zap,
  MessageSquare,
  Users,
  FileText,
  BarChart3
} from 'lucide-react'
import { Integration } from '../types'

export const mockIntegrations: Integration[] = [
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Sync your time entries with Google Calendar events',
    icon: <Calendar className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-20T10:30:00Z',
    status: 'active',
    category: 'calendar'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Get time tracking reminders and updates in Slack',
    icon: <Slack className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-20T09:15:00Z',
    status: 'active',
    category: 'communication'
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Automatically track time based on your commits',
    icon: <Github className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'productivity'
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Track time directly from your Trello cards',
    icon: <Trello className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-20T08:45:00Z',
    status: 'active',
    category: 'project-management'
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'Track design time with Figma integration',
    icon: <Figma className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'productivity'
  },
  {
    id: 'chrome-extension',
    name: 'Chrome Extension',
    description: 'Track time across web applications',
    icon: <Chrome className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-20T10:00:00Z',
    status: 'active',
    category: 'productivity'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect with 1000+ apps via Zapier automation',
    icon: <Zap className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'productivity'
  },
  {
    id: 'microsoft-teams',
    name: 'Microsoft Teams',
    description: 'Integrate with Microsoft Teams for collaboration',
    icon: <MessageSquare className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'communication'
  },
  {
    id: 'asana',
    name: 'Asana',
    description: 'Track time on Asana tasks and projects',
    icon: <Users className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-19T16:30:00Z',
    status: 'error',
    category: 'project-management'
  },
  {
    id: 'google-docs',
    name: 'Google Docs',
    description: 'Track time spent on document editing',
    icon: <FileText className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'productivity'
  },
  {
    id: 'tableau',
    name: 'Tableau',
    description: 'Export time data to Tableau for advanced analytics',
    icon: <BarChart3 className="h-5 w-5" />,
    connected: false,
    status: 'inactive',
    category: 'productivity'
  },
  {
    id: 'outlook',
    name: 'Microsoft Outlook',
    description: 'Sync with Outlook calendar and emails',
    icon: <Mail className="h-5 w-5" />,
    connected: true,
    lastSync: '2024-01-20T07:20:00Z',
    status: 'active',
    category: 'calendar'
  }
] 