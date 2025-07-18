import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Task, TaskFormData } from '../types'

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: TaskFormData) => Promise<boolean>
  isLoading: boolean
  task?: Task // If provided, it's an edit form
  title: string
  description: string
  availableProjects: string[]
}

const mockTeams = ['Frontend Team', 'Backend Team', 'DevOps Team', 'QA Team']

export const TaskForm: React.FC<TaskFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  task,
  title,
  description,
  availableProjects
}) => {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TaskFormData>()

  // Pre-fill form when editing
  useEffect(() => {
    if (task) {
      setValue('taskName', task.taskName)
      setValue('hoursToSpend', task.hoursToSpend)
      setValue('budgetHours', task.budgetHours)
      setValue('project', task.project)
      setValue('team', task.team)
      setValue('description', task.description)
    }
  }, [task, setValue])

  const handleFormSubmit = async (data: TaskFormData) => {
    const success = await onSubmit(data)
    if (success) {
      reset()
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Task Name */}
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

            {/* Hours to Spend */}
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

            {/* Budget Hours */}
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

            {/* Project */}
            <div className="space-y-2">
              <Label htmlFor="project">Project</Label>
              <Select value={watch('project')} onValueChange={(value) => setValue('project', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {availableProjects.map((project) => (
                    <SelectItem key={project} value={project}>
                      {project}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.project && (
                <p className="text-sm text-red-600">{errors.project.message}</p>
              )}
            </div>

            {/* Team */}
            <div className="space-y-2">
              <Label htmlFor="team">Team</Label>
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
              {errors.team && (
                <p className="text-sm text-red-600">{errors.team.message}</p>
              )}
            </div>
          </div>

          {/* Description */}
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
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (task ? 'Updating...' : 'Creating...') : (task ? 'Update Task' : 'Create Task')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
} 