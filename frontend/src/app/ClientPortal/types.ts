export interface Project {
  id: string
  name: string
  description: string
  progress: number
  budget: number
  spent: number
  timeline: string
  status: 'on-track' | 'delayed' | 'completed'
  nextMilestone: string
  team: { name: string, role: string, avatar: string }[]
}

export interface Timesheet {
  id: string
  week: string
  projectName: string
  totalHours: number
  hourlyRate: number
  status: 'pending' | 'approved' | 'rejected'
  breakdown: { date: string, hours: number, task: string }[]
  submittedBy: string
}

export interface Invoice {
  id: string
  number: string
  amount: number
  dueDate: string
  status: 'draft' | 'sent' | 'approved' | 'paid' | 'overdue'
  projectName: string
  items: { description: string, hours: number, rate: number, amount: number }[]
}

export interface CommentContext {
  type: 'timesheet' | 'invoice' | 'project'
  id: string
}

export type TabType = 'projects' | 'timesheets' | 'milestones' | 'invoices' | 'client-active' | 'client-archived' 