'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Filter, Clock, Users, Building, CheckCircle, Circle, Edit, Trash2, MoreVertical } from 'lucide-react'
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
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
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

  // Delete task
  const deleteTask = async (taskId: number) => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTasks(prev => prev.filter(task => task.id !== taskId))
        setIsDeleteDialogOpen(false)
        setSelectedTask(null)
      }
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Edit task
  const editTask = async (data: TaskFormData) => {
    if (!selectedTask) return
    
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${selectedTask.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: selectedTask.status
        }),
      })

      if (response.ok) {
        const updatedTask = await response.json()
        setTasks(prev => prev.map(task => 
          task.id === selectedTask.id ? updatedTask : task
        ))
        reset()
        setIsEditDialogOpen(false)
        setSelectedTask(null)
      }
    } catch (error) {
      console.error('Error updating task:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Open edit dialog with task data
  const openEditDialog = (task: Task) => {
    setSelectedTask(task)
    setValue('taskName', task.taskName)
    setValue('hoursToSpend', task.hoursToSpend)
    setValue('budgetHours', task.budgetHours)
    setValue('project', task.project)
    setValue('team', task.team)
    setValue('description', task.description)
    setIsEditDialogOpen(true)
  }

  // Open delete dialog
  const openDeleteDialog = (task: Task) => {
    setSelectedTask(task)
    setIsDeleteDialogOpen(true)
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

        {/* Edit Task Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
              <DialogDescription>
                Update the task details. All changes will be saved automatically.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(editTask)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editTaskName">Task Name</Label>
                  <Input
                    id="editTaskName"
                    {...register('taskName', { required: 'Task name is required' })}
                    placeholder="Enter task name"
                  />
                  {errors.taskName && (
                    <p className="text-sm text-red-600">{errors.taskName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editHoursToSpend">Hours to Spend</Label>
                  <Input
                    id="editHoursToSpend"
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
                  <Label htmlFor="editBudgetHours">Budget Hours</Label>
                  <Input
                    id="editBudgetHours"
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
                  <Label htmlFor="editProject">Project</Label>
                  <Select value={watch('project')} onValueChange={(value) => setValue('project', value)}>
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
                  <Label htmlFor="editTeam">Team</Label>
                  <Select value={watch('team')} onValueChange={(value) => setValue('team', value)}>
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
                <Label htmlFor="editDescription">Description</Label>
                <textarea
                  id="editDescription"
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
                    setIsEditDialogOpen(false)
                    setSelectedTask(null)
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Updating...' : 'Update Task'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Delete Task</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete "{selectedTask?.taskName}"? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDeleteDialogOpen(false)
                  setSelectedTask(null)
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => selectedTask && deleteTask(selectedTask.id)}
                disabled={isLoading}
              >
                {isLoading ? 'Deleting...' : 'Delete Task'}
              </Button>
            </DialogFooter>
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

      {/* Tasks List */}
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
        <div className="space-y-2">
          {/* Header - Hidden on mobile */}
          <div className="hidden md:block bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="grid grid-cols-12 gap-4 items-center text-sm font-medium text-gray-700">
              <div className="col-span-3">Task Name</div>
              <div className="col-span-2">Project</div>
              <div className="col-span-1">Team</div>
              <div className="col-span-2">Hours (Plan/Budget)</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-3">Actions</div>
            </div>
          </div>

          {/* Task Rows */}
          {filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200"
            >
              {/* Desktop Layout */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
                {/* Task Name */}
                <div className="col-span-3">
                  <div className="font-semibold text-gray-900">{task.taskName}</div>
                  {task.description && (
                    <div className="text-sm text-gray-500 mt-1 truncate">{task.description}</div>
                  )}
                </div>

                {/* Project */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Building className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{task.project}</span>
                  </div>
                </div>

                {/* Team */}
                <div className="col-span-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{task.team}</span>
                  </div>
                </div>

                {/* Hours */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      {task.hoursToSpend}h / {task.budgetHours}h
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className="col-span-1">
                  <Badge 
                    variant={task.status === 'Completed' ? 'default' : 'secondary'}
                    className={task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                  >
                    {task.status}
                  </Badge>
                </div>

                {/* Actions */}
                <div className="col-span-3 flex items-center gap-2">
                  {/* Status Toggle */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateTaskStatus(task.id, task.status === 'Completed' ? 'In Progress' : 'Completed')}
                    className="flex items-center gap-1 px-3"
                  >
                    {task.status === 'Completed' ? (
                      <>
                        <Circle className="w-3 h-3" />
                        <span className="hidden sm:inline">In Progress</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3 h-3" />
                        <span className="hidden sm:inline">Complete</span>
                      </>
                    )}
                  </Button>

                  {/* Edit Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog(task)}
                    className="h-8 w-8 p-0 hover:bg-blue-50"
                    title="Edit Task"
                  >
                    <Edit className="w-4 h-4 text-blue-600" />
                  </Button>

                  {/* Delete Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openDeleteDialog(task)}
                    className="h-8 w-8 p-0 hover:bg-red-50"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>

              {/* Mobile Layout */}
              <div className="md:hidden space-y-3">
                {/* Task Name and Status */}
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{task.taskName}</div>
                    {task.description && (
                      <div className="text-sm text-gray-500 mt-1">{task.description}</div>
                    )}
                  </div>
                  <Badge 
                    variant={task.status === 'Completed' ? 'default' : 'secondary'}
                    className={task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                  >
                    {task.status}
                  </Badge>
                </div>

                {/* Task Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{task.project}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{task.team}</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      {task.hoursToSpend}h planned / {task.budgetHours}h budget
                    </span>
                  </div>
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateTaskStatus(task.id, task.status === 'Completed' ? 'In Progress' : 'Completed')}
                    className="flex items-center gap-1 flex-1"
                  >
                    {task.status === 'Completed' ? (
                      <>
                        <Circle className="w-3 h-3" />
                        Mark In Progress
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3 h-3" />
                        Mark Complete
                      </>
                    )}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog(task)}
                    className="h-8 w-8 p-0 hover:bg-blue-50"
                    title="Edit Task"
                  >
                    <Edit className="w-4 h-4 text-blue-600" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openDeleteDialog(task)}
                    className="h-8 w-8 p-0 hover:bg-red-50"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Tasks