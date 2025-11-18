import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Task, TaskFormData } from '../types'
import { VALIDATION, TEAMS } from '../constants'

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: TaskFormData) => Promise<boolean>
  isLoading: boolean
  task?: Task
  title: string
  description: string
  availableProjects: string[]
}

// field for entering task name
const TaskNameField: React.FC<{
  register: any
  errors: any
}> = ({ register, errors }) => (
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
)

// field for hours input
const HoursField: React.FC<{
  id: string
  label: string
  register: any
  errors: any
  fieldName: 'hoursToSpend' | 'budgetHours'
}> = ({ id, label, register, errors, fieldName }) => (
  <div className="space-y-2">
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      type="number"
      step={VALIDATION.HOUR_STEP}
      {...register(fieldName, {
        required: `${label} is required`,
        min: { value: VALIDATION.MIN_HOURS, message: `Minimum ${VALIDATION.MIN_HOURS} hours` },
      })}
      placeholder="0.0"
    />
    {errors[fieldName] && (
      <p className="text-sm text-red-600">{errors[fieldName].message}</p>
    )}
  </div>
)

// dropdown to select project
const ProjectField: React.FC<{
  value: string
  onChange: (value: string) => void
  availableProjects: string[]
  errors: any
}> = ({ value, onChange, availableProjects, errors }) => (
  <div className="space-y-2">
    <Label htmlFor="project">Project</Label>
    <Select value={value} onValueChange={onChange}>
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
)

// dropdown to select team
const TeamField: React.FC<{
  value: string
  onChange: (value: string) => void
  errors: any
}> = ({ value, onChange, errors }) => (
  <div className="space-y-2">
    <Label htmlFor="team">Team</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select team" />
      </SelectTrigger>
      <SelectContent>
        {TEAMS.map((team) => (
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
)

// textarea for task description
const DescriptionField: React.FC<{
  register: any
}> = ({ register }) => (
  <div className="space-y-2">
    <Label htmlFor="description">Description</Label>
    <textarea
      id="description"
      {...register('description')}
      className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Enter task description..."
    />
  </div>
)

// form for creating/editing tasks
export const TaskForm: React.FC<TaskFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  task,
  title,
  description,
  availableProjects,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TaskFormData>()

  // fill form when editing existing task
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

  const isEditing = !!task

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TaskNameField register={register} errors={errors} />

            <HoursField
              id="hoursToSpend"
              label="Hours to Spend"
              register={register}
              errors={errors}
              fieldName="hoursToSpend"
            />

            <HoursField
              id="budgetHours"
              label="Budget Hours"
              register={register}
              errors={errors}
              fieldName="budgetHours"
            />

            <ProjectField
              value={watch('project')}
              onChange={(value) => setValue('project', value)}
              availableProjects={availableProjects}
              errors={errors}
            />

            <TeamField
              value={watch('team')}
              onChange={(value) => setValue('team', value)}
              errors={errors}
            />
          </div>

          <DescriptionField register={register} />

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading
                ? isEditing
                  ? 'Updating...'
                  : 'Creating...'
                : isEditing
                ? 'Update Task'
                : 'Create Task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
