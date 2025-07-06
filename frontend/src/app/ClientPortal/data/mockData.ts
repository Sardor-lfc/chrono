import { Project, Timesheet, Invoice } from '../types'

export const projects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Website Redesign',
    description: 'Complete redesign of the e-commerce platform with modern UI/UX',
    progress: 65,
    budget: 12000,
    spent: 7800,
    timeline: 'On Track',
    status: 'on-track',
    nextMilestone: 'Design Review & Approval',
    team: [
      { name: 'Sarah Chen', role: 'UI/UX Designer', avatar: '/api/placeholder/32/32' },
      { name: 'Marcus Rodriguez', role: 'Frontend Developer', avatar: '/api/placeholder/32/32' },
      { name: 'Emily Watson', role: 'Project Manager', avatar: '/api/placeholder/32/32' }
    ]
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Native iOS and Android app development',
    progress: 30,
    budget: 15000,
    spent: 4500,
    timeline: '2 days behind',
    status: 'delayed',
    nextMilestone: 'Prototype Demo',
    team: [
      { name: 'David Kim', role: 'Mobile Developer', avatar: '/api/placeholder/32/32' },
      { name: 'Lisa Wang', role: 'Backend Developer', avatar: '/api/placeholder/32/32' }
    ]
  }
]

export const timesheets: Timesheet[] = [
  {
    id: '1',
    week: 'Jan 8-14, 2024',
    projectName: 'E-commerce Website Redesign',
    totalHours: 42,
    hourlyRate: 85,
    status: 'pending',
    submittedBy: 'Sarah Chen',
    breakdown: [
      { date: '2024-01-08', hours: 8, task: 'Homepage wireframes' },
      { date: '2024-01-09', hours: 7.5, task: 'User journey mapping' },
      { date: '2024-01-10', hours: 8, task: 'Design system creation' },
      { date: '2024-01-11', hours: 6, task: 'Client feedback integration' },
      { date: '2024-01-12', hours: 12.5, task: 'High-fidelity mockups' }
    ]
  },
  {
    id: '2',
    week: 'Jan 1-7, 2024',
    projectName: 'Mobile App Development',
    totalHours: 38,
    hourlyRate: 95,
    status: 'approved',
    submittedBy: 'David Kim',
    breakdown: [
      { date: '2024-01-02', hours: 8, task: 'App architecture planning' },
      { date: '2024-01-03', hours: 8, task: 'Login screen development' },
      { date: '2024-01-04', hours: 7, task: 'API integration' },
      { date: '2024-01-05', hours: 8, task: 'Navigation setup' },
      { date: '2024-01-06', hours: 7, task: 'Testing and debugging' }
    ]
  }
]

export const invoices: Invoice[] = [
  {
    id: '1',
    number: 'INV-2024-001',
    amount: 3570,
    dueDate: '2024-02-15',
    status: 'sent',
    projectName: 'E-commerce Website Redesign',
    items: [
      { description: 'UI/UX Design - 40 hours', hours: 40, rate: 85, amount: 3400 },
      { description: 'Project Management - 2 hours', hours: 2, rate: 85, amount: 170 }
    ]
  },
  {
    id: '2',
    number: 'INV-2024-002',
    amount: 3610,
    dueDate: '2024-02-01',
    status: 'approved',
    projectName: 'Mobile App Development',
    items: [
      { description: 'Mobile Development - 38 hours', hours: 38, rate: 95, amount: 3610 }
    ]
  }
] 