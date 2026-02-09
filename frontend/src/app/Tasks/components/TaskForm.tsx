import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Task, TaskFormData } from '../types'
import { VALIDATION, TEAMS } from '../constants'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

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

const TaskNameField: React.FC<{
  register: any
  errors: any
  themeColors: ThemeColors
}> = ({ register, errors, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <Label htmlFor="taskName" style={{ color: themeColors.primary }}>
        {t.tasks.labels.taskName}
      </Label>
      <Input
        id="taskName"
        {...register('taskName', { required: t.tasks.validation.taskNameRequired })}
        placeholder={t.tasks.placeholders.taskName}
        style={{ borderColor: themeColors.accent }}
      />
      {errors.taskName && (
        <p className="text-sm text-red-600">{errors.taskName.message}</p>
      )}
    </div>
  )
}

const HoursField: React.FC<{
  id: string
  label: string
  register: any
  errors: any
  fieldName: 'hoursToSpend' | 'budgetHours'
  themeColors: ThemeColors
}> = ({ id, label, register, errors, fieldName, themeColors }) => {
  const { t } = useTranslation()

  return (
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
        placeholder={t.tasks.placeholders.hours}
        style={{ borderColor: themeColors.accent }}
      />
      {errors[fieldName] && (
        <p className="text-sm text-red-600">{errors[fieldName].message}</p>
      )}
    </div>
  )
}

const ProjectField: React.FC<{
  value: string
  onChange: (value: string) => void
  availableProjects: string[]
  errors: any
  themeColors: ThemeColors
}> = ({ value, onChange, availableProjects, errors, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <Label htmlFor="project" style={{ color: themeColors.primary }}>
        {t.tasks.labels.project}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger style={{ borderColor: themeColors.accent }}>
          <SelectValue placeholder={t.tasks.placeholders.selectProject} />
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
}

const TeamField: React.FC<{
  value: string
  onChange: (value: string) => void
  errors: any
  themeColors: ThemeColors
}> = ({ value, onChange, errors, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <Label htmlFor="team" style={{ color: themeColors.primary }}>
        {t.tasks.labels.team}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger style={{ borderColor: themeColors.accent }}>
          <SelectValue placeholder={t.tasks.placeholders.selectTeam} />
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
}

const DescriptionField: React.FC<{
  register: any
  themeColors: ThemeColors
}> = ({ register, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-2">
      <Label htmlFor="description" style={{ color: themeColors.primary }}>
        {t.tasks.labels.description}
      </Label>
      <textarea
        id="description"
        {...register('description')}
        className="w-full min-h-[100px] px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors"
        style={{ borderColor: themeColors.accent }}
        placeholder={t.tasks.placeholders.description}
      />
    </div>
  )
}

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
  const { t } = useTranslation()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TaskFormData>()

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
        className="max-w-[95vw] sm:max-w-[600px] transition-colors"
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

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <TaskNameField register={register} errors={errors} themeColors={themeColors} />

            <HoursField
              id="hoursToSpend"
              label={t.tasks.labels.hoursToSpend}
              register={register}
              errors={errors}
              fieldName="hoursToSpend"
              themeColors={themeColors}
            />

            <HoursField
              id="budgetHours"
              label={t.tasks.labels.budgetHours}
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

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              style={{ borderColor: themeColors.accent }}
            >
              {t.tasks.buttons.cancel}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="text-white"
              style={{ backgroundColor: themeColors.primary }}
            >
              {isLoading
                ? isEditing
                  ? t.tasks.buttons.updating
                  : t.tasks.buttons.creating
                : isEditing
                ? t.tasks.buttons.updateTask
                : t.tasks.buttons.createTask}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
