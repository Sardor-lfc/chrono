"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  FolderKanban, 
  Clock, 
  CheckSquare, 
  DollarSign, 
  MessageCircle, 
  Download, 
  Eye, 
  Calendar, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  FileText,
  Users,
  Target,
  Milestone,
  CreditCard,
  Send,
  XCircle,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react'

interface Project {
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

interface Timesheet {
  id: string
  week: string
  projectName: string
  totalHours: number
  hourlyRate: number
  status: 'pending' | 'approved' | 'rejected'
  breakdown: { date: string, hours: number, task: string }[]
  submittedBy: string
}

interface Invoice {
  id: string
  number: string
  amount: number
  dueDate: string
  status: 'draft' | 'sent' | 'approved' | 'paid' | 'overdue'
  projectName: string
  items: { description: string, hours: number, rate: number, amount: number }[]
}

const ClientPortal = () => {
  const [activeTab, setActiveTab] = useState('projects')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const projects: Project[] = [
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

  const timesheets: Timesheet[] = [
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

  const invoices: Invoice[] = [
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'text-green-600 bg-green-50 border-green-200'
      case 'delayed': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'completed': return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'pending': return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'approved': return 'text-green-600 bg-green-50 border-green-200'
      case 'rejected': return 'text-red-600 bg-red-50 border-red-200'
      case 'paid': return 'text-green-600 bg-green-50 border-green-200'
      case 'sent': return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'overdue': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-track': return <CheckCircle className="h-4 w-4" />
      case 'delayed': return <AlertCircle className="h-4 w-4" />
      case 'completed': return <CheckSquare className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      case 'approved': return <ThumbsUp className="h-4 w-4" />
      case 'rejected': return <ThumbsDown className="h-4 w-4" />
      case 'paid': return <CheckCircle className="h-4 w-4" />
      case 'sent': return <Send className="h-4 w-4" />
      case 'overdue': return <XCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Client Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, TechCorp Inc.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                Messages
              </Button>
              <Avatar>
                <AvatarImage src="/api/placeholder/32/32" alt="Client" />
                <AvatarFallback>TC</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-96">
            <TabsTrigger value="projects" className="gap-2">
              <FolderKanban className="h-4 w-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="timesheets" className="gap-2">
              <Clock className="h-4 w-4" />
              Timesheets
            </TabsTrigger>
            <TabsTrigger value="milestones" className="gap-2">
              <Target className="h-4 w-4" />
              Milestones
            </TabsTrigger>
            <TabsTrigger value="invoices" className="gap-2">
              <DollarSign className="h-4 w-4" />
              Invoices
            </TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{project.name}</CardTitle>
                        <CardDescription className="text-sm">
                          {project.description}
                        </CardDescription>
                      </div>
                      <Badge className={`${getStatusColor(project.status)} border gap-1`}>
                        {getStatusIcon(project.status)}
                        {project.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Progress */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm font-bold">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    {/* Budget */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Budget</p>
                        <p className="font-semibold">${project.budget.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Spent</p>
                        <p className="font-semibold text-blue-600">${project.spent.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Next Milestone */}
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-1">
                        <Milestone className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">Next Milestone</span>
                      </div>
                      <p className="text-sm text-blue-700">{project.nextMilestone}</p>
                    </div>

                    {/* Team */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Team</p>
                      <div className="flex items-center gap-2">
                        {project.team.map((member, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={member.avatar} alt={member.name} />
                              <AvatarFallback className="text-xs">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            {index === 0 && (
                              <div className="text-xs">
                                <p className="font-medium">{member.name}</p>
                                <p className="text-gray-500">{member.role}</p>
                              </div>
                            )}
                          </div>
                        ))}
                        {project.team.length > 1 && (
                          <span className="text-xs text-gray-500 ml-1">
                            +{project.team.length - 1} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => setSelectedProject(project.id)}>
                        View Details
                      </Button>
                      <Button variant="outline" className="gap-2">
                        <MessageCircle className="h-4 w-4" />
                        Message Team
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Timesheets Tab */}
          <TabsContent value="timesheets" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Timesheet Approvals</h2>
              <Badge variant="outline" className="gap-1">
                <Clock className="h-4 w-4" />
                {timesheets.filter(t => t.status === 'pending').length} pending
              </Badge>
            </div>

            <div className="space-y-4">
              {timesheets.map((timesheet) => (
                <Card key={timesheet.id} className="shadow-lg border-0">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{timesheet.week}</CardTitle>
                        <CardDescription>
                          {timesheet.projectName} • Submitted by {timesheet.submittedBy}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <Badge className={`${getStatusColor(timesheet.status)} border gap-1 mb-2`}>
                          {getStatusIcon(timesheet.status)}
                          {timesheet.status}
                        </Badge>
                        <p className="text-sm text-gray-600">
                          {timesheet.totalHours}h @ ${timesheet.hourlyRate}/hr
                        </p>
                        <p className="font-bold text-lg">
                          ${(timesheet.totalHours * timesheet.hourlyRate).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Time Breakdown */}
                    <div>
                      <h4 className="font-medium mb-3">Time Breakdown</h4>
                      <div className="space-y-2">
                        {timesheet.breakdown.map((entry, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium w-20">
                                {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                              <span className="text-sm text-gray-600">{entry.task}</span>
                            </div>
                            <Badge variant="outline">{entry.hours}h</Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    {timesheet.status === 'pending' && (
                      <div className="flex gap-2 pt-4 border-t">
                        <Button className="flex-1 gap-2">
                          <ThumbsUp className="h-4 w-4" />
                          Approve
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <MessageCircle className="h-4 w-4" />
                          Add Comment
                        </Button>
                        <Button variant="destructive" className="gap-2">
                          <ThumbsDown className="h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    )}

                    {timesheet.status === 'approved' && (
                      <div className="flex gap-2 pt-4 border-t">
                        <Button variant="outline" className="gap-2">
                          <Download className="h-4 w-4" />
                          Download PDF
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <FileText className="h-4 w-4" />
                          Generate Invoice
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones" className="space-y-6">
            <h2 className="text-2xl font-bold">Project Milestones</h2>
            
            {projects.map((project) => (
              <Card key={project.id} className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FolderKanban className="h-5 w-5" />
                    {project.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Timeline */}
                    <div className="relative">
                      <div className="absolute left-4 top-6 bottom-0 w-0.5 bg-gray-200"></div>
                      
                      {[
                        { name: 'Project Kickoff', date: '2024-01-01', status: 'completed' },
                        { name: 'Requirements Analysis', date: '2024-01-08', status: 'completed' },
                        { name: 'Design Phase', date: '2024-01-15', status: 'completed' },
                        { name: 'Development Start', date: '2024-01-22', status: 'completed' },
                        { name: 'Design Review & Approval', date: '2024-02-05', status: 'pending' },
                        { name: 'Beta Testing', date: '2024-02-15', status: 'upcoming' },
                        { name: 'Final Delivery', date: '2024-03-01', status: 'upcoming' }
                      ].map((milestone, index) => (
                        <div key={index} className="relative flex items-center gap-4 pb-6">
                          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 bg-white ${
                            milestone.status === 'completed' ? 'border-green-500 bg-green-50' :
                            milestone.status === 'pending' ? 'border-blue-500 bg-blue-50' :
                            'border-gray-300'
                          }`}>
                            {milestone.status === 'completed' ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : milestone.status === 'pending' ? (
                              <Clock className="h-4 w-4 text-blue-500" />
                            ) : (
                              <div className="w-2 h-2 bg-gray-300 rounded-full" />
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-gray-900">{milestone.name}</h4>
                              <Badge className={`${getStatusColor(milestone.status)} border`}>
                                {milestone.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{milestone.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Invoices Tab */}
          <TabsContent value="invoices" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Invoices</h2>
              <div className="flex gap-2">
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-4 w-4" />
                  {invoices.filter(i => i.status === 'sent').length} pending approval
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <DollarSign className="h-4 w-4" />
                  ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()} total
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              {invoices.map((invoice) => (
                <Card key={invoice.id} className="shadow-lg border-0">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{invoice.number}</CardTitle>
                        <CardDescription>
                          {invoice.projectName} • Due {invoice.dueDate}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <Badge className={`${getStatusColor(invoice.status)} border gap-1 mb-2`}>
                          {getStatusIcon(invoice.status)}
                          {invoice.status}
                        </Badge>
                        <p className="text-2xl font-bold">${invoice.amount.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Invoice Items */}
                    <div>
                      <h4 className="font-medium mb-3">Invoice Items</h4>
                      <div className="space-y-2">
                        {invoice.items.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div>
                              <p className="font-medium">{item.description}</p>
                              <p className="text-sm text-gray-600">
                                {item.hours} hours × ${item.rate}/hr
                              </p>
                            </div>
                            <p className="font-bold">${item.amount.toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button variant="outline" className="gap-2">
                        <Eye className="h-4 w-4" />
                        View Details
                      </Button>
                      <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" />
                        Download PDF
                      </Button>
                      
                      {invoice.status === 'sent' && (
                        <>
                          <Button className="gap-2">
                            <ThumbsUp className="h-4 w-4" />
                            Approve
                          </Button>
                          <Button variant="outline" className="gap-2">
                            <MessageCircle className="h-4 w-4" />
                            Discuss
                          </Button>
                        </>
                      )}
                      
                      {invoice.status === 'approved' && (
                        <Button className="gap-2">
                          <CreditCard className="h-4 w-4" />
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ClientPortal 