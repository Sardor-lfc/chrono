'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Filter, Clock, Users, Building, CheckCircle, Circle } from 'lucide-react'
import { useForm } from 'react-hook-form'

interface Task {
  id: number
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  status: 'In Progress' | 'Completed'
  description: string
}

interface TaskFormData {
  taskName: string
  hoursToSpend: number
  budgetHours: number
  project: string
  team: string
  description: string
}

const mockProjects = ['Project Alpha', 'Project Beta', 'Project Gamma', 'Project Delta']
const mockTeams = ['Frontend Team', 'Backend Team', 'DevOps Team', 'QA Team']

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [projectFilter, setProjectFilter] = useState<string>('All')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TaskFormData>()

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/tasks')
      if (response.ok) {
        const data = await response.json()
        setTasks(data)
        setFilteredTasks(data)
      }
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // Filter tasks based on status and project
  useEffect(() => {
    let filtered = tasks

    if (statusFilter !== 'All') {
      filtered = filtered.filter(task => task.status === statusFilter)
    }

    if (projectFilter !== 'All') {
      filtered = filtered.filter(task => task.project === projectFilter)
    }

    setFilteredTasks(filtered)
  }, [tasks, statusFilter, projectFilter])

  // Submit new task
  const onSubmit = async (data: TaskFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('http://localhost:8080/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: 'In Progress'
        }),
      })

      if (response.ok) {
        const newTask = await response.json()
        setTasks(prev => [...prev, newTask])
        reset()
        setIsDialogOpen(false)
      }
    } catch (error) {
      console.error('Error creating task:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Get unique projects from tasks
  const availableProjects = Array.from(new Set([...mockProjects, ...tasks.map(task => task.project)]))

  // Update task status
  const updateTaskStatus = async (taskId: number, newStatus: 'In Progress' | 'Completed') => {
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}/status?status=${newStatus}`, {
        method: 'PATCH',
      })

      if (response.ok) {
        const updatedTask = await response.json()
        setTasks(prev => prev.map(task => 
          task.id === taskId ? { ...task, status: newStatus } : task
        ))
      }
    } catch (error) {
      console.error('Error updating task status:', error)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-600 mt-2">Manage and track your project tasks</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>
                Add a new task to your project. Fill in all the required details.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taskName">Task Name</Label>
                  <Input
                    id="taskName"
                    {...register('taskName', { required: 'Task name is required' })}
                    placeholder="Enter task name"
                  />
                  {errors.taskName && (
                    <p className="text-sm text-red-600">{errors.taskName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hoursToSpend">Hours to Spend</Label>
                  <Input
                    id="hoursToSpend"
                    type="number"
                    step="0.5"
                    {...register('hoursToSpend', { 
                      required: 'Hours to spend is required',
                      min: { value: 0.5, message: 'Minimum 0.5 hours' }
                    })}
                    placeholder="0.0"
                  />
                  {errors.hoursToSpend && (
                    <p className="text-sm text-red-600">{errors.hoursToSpend.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budgetHours">Budget Hours</Label>
                  <Input
                    id="budgetHours"
                    type="number"
                    step="0.5"
                    {...register('budgetHours', { 
                      required: 'Budget hours is required',
                      min: { value: 0.5, message: 'Minimum 0.5 hours' }
                    })}
                    placeholder="0.0"
                  />
                  {errors.budgetHours && (
                    <p className="text-sm text-red-600">{errors.budgetHours.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Select onValueChange={(value) => setValue('project', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockProjects.map((project) => (
                        <SelectItem key={project} value={project}>
                          {project}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="team">Team</Label>
                  <Select onValueChange={(value) => setValue('team', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockTeams.map((team) => (
                        <SelectItem key={team} value={team}>
                          {team}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  {...register('description')}
                  className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter task description..."
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    reset()
                    setIsDialogOpen(false)
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Creating...' : 'Create Task'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filters:</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="space-y-1">
            <Label className="text-xs text-gray-600">Status</Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs text-gray-600">Project</Label>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Projects</SelectItem>
                {availableProjects.map((project) => (
                  <SelectItem key={project} value={project}>
                    {project}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="ml-auto text-sm text-gray-600">
          {filteredTasks.length} of {tasks.length} tasks
        </div>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
          <p className="text-gray-500 mb-4">
            {tasks.length === 0 
              ? "Get started by creating your first task"
              : "Try adjusting your filters or create a new task"
            }
          </p>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Task
              </Button>
            </DialogTrigger>
          </Dialog>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <Card key={task.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg font-semibold">
                    {task.taskName}
                  </CardTitle>
                  <Badge 
                    variant={task.status === 'Completed' ? 'default' : 'secondary'}
                    className={task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                  >
                    {task.status}
                  </Badge>
                </div>
                {task.description && (
                  <CardDescription className="text-sm text-gray-600">
                    {task.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Building className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Project:</span>
                    <span className="text-gray-600">{task.project}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Team:</span>
                    <span className="text-gray-600">{task.team}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Hours:</span>
                    <span className="text-gray-600">
                      {task.hoursToSpend}h planned / {task.budgetHours}h budget
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateTaskStatus(task.id, task.status === 'Completed' ? 'In Progress' : 'Completed')}
                      className="flex items-center gap-2"
                    >
                      {task.status === 'Completed' ? (
                        <>
                          <Circle className="w-4 h-4" />
                          Mark In Progress
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Mark Complete
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Tasks