import { Invoice } from '../types'

// Note: Projects and Timesheets are now fetched from the backend API
// See hooks/useProjects.ts and hooks/useTimesheets.ts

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