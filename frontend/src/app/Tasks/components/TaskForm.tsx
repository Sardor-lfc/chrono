import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Task, TaskFormData } from '../types'
import { VALIDATION, TEAMS } from '../constants'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: TaskFormData) => Promise<boolean>
  isLoading: boolean
  task?: Task
  title: string
  description: string
  availableProjects: string[]
  themeColors: ThemeColors
}

// field for entering task name
const TaskNameField: React.FC<{
  register: any
  errors: any
  themeColors: ThemeColors
}> = ({ register, errors, themeColors }) => (
  <div className="space-y-2">
    <Label htmlFor="taskName" style={{ color: themeColors.primary }}>
      Task Name
    </Label>
    <Input
      id="taskName"
      {...register('taskName', { required: 'Task name is required' })}
      placeholder="Enter task name"
      style={{ borderColor: themeColors.accent }}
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
  themeColors: ThemeColors
}> = ({ id, label, register, errors, fieldName, themeColors }) => (
  <div className="space-y-2">
    <Label htmlFor={id} style={{ color: themeColors.primary }}>
      {label}
    </Label>
    <Input
      id={id}
      type="number"
      step={VALIDATION.HOUR_STEP}
      {...register(fieldName, {
        required: `${label} is required`,
        min: { value: VALIDATION.MIN_HOURS, message: `Minimum ${VALIDATION.MIN_HOURS} hours` },
      })}
      placeholder="0.0"
      style={{ borderColor: themeColors.accent }}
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
  themeColors: ThemeColors
}> = ({ value, onChange, availableProjects, errors, themeColors }) => (
  <div className="space-y-2">
    <Label htmlFor="project" style={{ color: themeColors.primary }}>
      Project
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger style={{ borderColor: themeColors.accent }}>
        <SelectValue placeholder="Select project" />
      </SelectTrigger>
      <SelectContent
        className="transition-colors"
        style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
      >
        {availableProjects.map((project) => (
          <SelectItem
            key={project}
            value={project}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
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
  themeColors: ThemeColors
}> = ({ value, onChange, errors, themeColors }) => (
  <div className="space-y-2">
    <Label htmlFor="team" style={{ color: themeColors.primary }}>
      Team
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger style={{ borderColor: themeColors.accent }}>
        <SelectValue placeholder="Select team" />
      </SelectTrigger>
      <SelectContent
        className="transition-colors"
        style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
      >
        {TEAMS.map((team) => (
          <SelectItem
            key={team}
            value={team}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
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
  themeColors: ThemeColors
}> = ({ register, themeColors }) => (
  <div className="space-y-2">
    <Label htmlFor="description" style={{ color: themeColors.primary }}>
      Description
    </Label>
    <textarea
      id="description"
      {...register('description')}
      className="w-full min-h-[100px] px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors"
      style={{ borderColor: themeColors.accent }}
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
  themeColors,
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
      <DialogContent
        className="sm:max-w-[600px] transition-colors"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.accent,
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: themeColors.primary }}>{title}</DialogTitle>
          <DialogDescription style={{ color: themeColors.secondary }}>
            {description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TaskNameField register={register} errors={errors} themeColors={themeColors} />

            <HoursField
              id="hoursToSpend"
              label="Hours to Spend"
              register={register}
              errors={errors}
              fieldName="hoursToSpend"
              themeColors={themeColors}
            />

            <HoursField
              id="budgetHours"
              label="Budget Hours"
              register={register}
              errors={errors}
              fieldName="budgetHours"
              themeColors={themeColors}
            />

            <ProjectField
              value={watch('project')}
              onChange={(value) => setValue('project', value)}
              availableProjects={availableProjects}
              errors={errors}
              themeColors={themeColors}
            />

            <TeamField
              value={watch('team')}
              onChange={(value) => setValue('team', value)}
              errors={errors}
              themeColors={themeColors}
            />
          </div>

          <DescriptionField register={register} themeColors={themeColors} />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              style={{ borderColor: themeColors.accent }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="text-white"
              style={{ backgroundColor: themeColors.primary }}
            >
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
