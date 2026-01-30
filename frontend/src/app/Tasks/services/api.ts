import { Task, TaskFormData } from '../types'
import { extractVoiceFilename } from '../utils'
import { VOICE_TASK_DEFAULTS, TASK_STATUS } from '../constants'
import {
  fetchAllPlanningTasks,
  createPlanningTask,
  updatePlanningTask,
  deletePlanningTask,
} from '@/lib/api/planning/planningApi'
import { fetchProjectNames } from '@/lib/api/tasks/tasksApi'
import {
  fetchTranscriptions,
  deleteTranscription,
  type Transcription,
} from '@/lib/api/voice/voiceApi'
import type { PlanningTask } from '@/types/planning'

export async function fetchProjects(): Promise<string[]> {
  return fetchProjectNames()
}

function planningStatusToTaskStatus(status: string): Task['status'] {
  if (status === 'DONE') return 'Completed'
  return 'In Progress'
}

function taskStatusToPlanningStatus(status: string): 'TODO' | 'IN_PROGRESS' | 'DONE' {
  if (status === 'Completed') return 'DONE'
  return 'IN_PROGRESS'
}

function planningTaskToTask(pt: PlanningTask): Task {
  return {
    id: pt.id,
    taskName: pt.title,
    hoursToSpend: pt.estimatedHours ?? 0,
    budgetHours: pt.estimatedHours ? pt.estimatedHours + 1 : 1,
    project: pt.projectName ?? 'General',
    team: pt.team ?? 'Development',
    status: planningStatusToTaskStatus(pt.status),
    description: pt.description ?? '',
    source: (pt.source?.toLowerCase() === 'voice' ? 'voice' : 'manual') as Task['source'],
    timestamp: pt.createdAt,
    createdAt: pt.createdAt,
    updatedAt: pt.updatedAt,
  }
}

export async function fetchManualTasks(): Promise<Task[]> {
  try {
    const data = await fetchAllPlanningTasks()
    return data.map(planningTaskToTask)
  } catch {
    return []
  }
}

function convertVoiceToTask(
  transcription: Transcription,
  availableProjects: string[]
): Task {
  const text = transcription.text.toLowerCase()

  let project = VOICE_TASK_DEFAULTS.PROJECT
  for (const projectName of availableProjects) {
    if (text.includes(projectName.toLowerCase())) {
      project = projectName
      break
    }
  }

  let hoursToSpend = VOICE_TASK_DEFAULTS.HOURS
  const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hour|hr)/i)
  if (hourMatch) {
    hoursToSpend = parseFloat(hourMatch[1])
  }

  let team = VOICE_TASK_DEFAULTS.TEAM
  if (text.includes('design')) team = 'Design'
  else if (text.includes('marketing')) team = 'Marketing'
  else if (text.includes('qa') || text.includes('test')) team = 'QA'

  return {
    id: `voice_${transcription.filename}`,
    taskName:
      transcription.text.length > 50
        ? transcription.text.substring(0, 50) + '...'
        : transcription.text,
    hoursToSpend,
    budgetHours: hoursToSpend + VOICE_TASK_DEFAULTS.BUFFER_HOURS,
    project,
    team,
    status: TASK_STATUS.IN_PROGRESS,
    description: transcription.text,
    source: 'voice' as const,
    timestamp: transcription.timestamp,
    originalTranscription: transcription.text,
  }
}

export async function fetchVoiceTasks(availableProjects: string[]): Promise<Task[]> {
  try {
    const transcriptions = await fetchTranscriptions()
    return transcriptions.map(t => convertVoiceToTask(t, availableProjects))
  } catch {
    return []
  }
}

export async function createTask(data: TaskFormData): Promise<Task | null> {
  try {
    const result = await createPlanningTask({
      title: data.taskName,
      description: data.description,
      estimatedHours: data.hoursToSpend,
      team: data.team,
      source: 'MANUAL',
      status: 'TODO',
    })
    return planningTaskToTask(result)
  } catch {
    return null
  }
}

export async function updateTask(
  taskId: number | string,
  data: TaskFormData,
  currentStatus: Task['status']
): Promise<Task | null> {
  try {
    const result = await updatePlanningTask(Number(taskId), {
      title: data.taskName,
      description: data.description,
      estimatedHours: data.hoursToSpend,
      status: taskStatusToPlanningStatus(currentStatus),
    })
    return planningTaskToTask(result)
  } catch {
    return null
  }
}

export async function updateTaskStatus(
  taskId: number | string,
  newStatus: Task['status']
): Promise<boolean> {
  try {
    await updatePlanningTask(Number(taskId), {
      status: taskStatusToPlanningStatus(newStatus),
    })
    return true
  } catch {
    return false
  }
}

export async function deleteManualTask(taskId: number | string): Promise<boolean> {
  try {
    await deletePlanningTask(Number(taskId))
    return true
  } catch {
    return false
  }
}

export async function deleteVoiceTask(taskId: string | number): Promise<boolean> {
  const filename = extractVoiceFilename(taskId)
  return deleteTranscription(filename)
}
