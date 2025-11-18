import { Task, TaskFormData, VoiceTranscription } from '../types'
import { buildApiUrl, extractVoiceFilename } from '../utils'
import { API_ENDPOINTS, VOICE_TASK_DEFAULTS, TASK_STATUS } from '../constants'

// get all projects from backend
export async function fetchProjects(): Promise<string[]> {
  try {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.PROJECTS))
    if (response.ok) {
      const data = await response.json()
      return data.map((project: any) => project.name)
    }
  } catch (error) {
    console.error('Error fetching projects:', error)
  }
  return []
}

// fetch tasks that were created manually
export async function fetchManualTasks(): Promise<Task[]> {
  try {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.TASKS))
    if (response.ok) {
      const data = await response.json()
      return data.map((task: any) => ({
        ...task,
        source: 'manual' as const,
      }))
    }
  } catch (error) {
    console.error('Error fetching manual tasks:', error)
  }
  return []
}

// convert voice transcription into a proper task object
function convertVoiceToTask(
  transcription: VoiceTranscription,
  availableProjects: string[]
): Task {
  const text = transcription.text.toLowerCase()

  // try finding a project name in the transcription text
  let project = VOICE_TASK_DEFAULTS.PROJECT
  for (const projectName of availableProjects) {
    if (text.includes(projectName.toLowerCase())) {
      project = projectName
      break
    }
  }

  // look for hours mentioned in text
  let hoursToSpend = VOICE_TASK_DEFAULTS.HOURS
  const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hour|hr)/i)
  if (hourMatch) {
    hoursToSpend = parseFloat(hourMatch[1])
  }

  // guess the team from keywords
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

// get voice transcriptions and turn them into tasks
export async function fetchVoiceTasks(availableProjects: string[]): Promise<Task[]> {
  try {
    const response = await fetch(API_ENDPOINTS.TRANSCRIPTIONS)
    if (response.ok) {
      const data = await response.json()
      if (data.transcriptions) {
        return data.transcriptions.map((transcription: VoiceTranscription) =>
          convertVoiceToTask(transcription, availableProjects)
        )
      }
    }
  } catch (error) {
    console.error('Error fetching voice transcriptions:', error)
  }
  return []
}

// creates a new task in the database
export async function createTask(data: TaskFormData): Promise<Task | null> {
  try {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.TASKS), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        status: TASK_STATUS.IN_PROGRESS,
      }),
    })

    if (response.ok) {
      const newTask = await response.json()
      return { ...newTask, source: 'manual' as const }
    }
  } catch (error) {
    console.error('Error creating task:', error)
  }
  return null
}

// update existing task with new data
export async function updateTask(
  taskId: number | string,
  data: TaskFormData,
  currentStatus: Task['status']
): Promise<Task | null> {
  try {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.TASKS}/${taskId}`), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        status: currentStatus,
      }),
    })

    if (response.ok) {
      const updatedTask = await response.json()
      return { ...updatedTask, source: 'manual' as const }
    }
  } catch (error) {
    console.error('Error updating task:', error)
  }
  return null
}

// change task status to completed or in progress
export async function updateTaskStatus(
  taskId: number | string,
  newStatus: Task['status']
): Promise<boolean> {
  try {
    const response = await fetch(
      buildApiUrl(`${API_ENDPOINTS.TASKS}/${taskId}/status?status=${newStatus}`),
      {
        method: 'PATCH',
      }
    )
    return response.ok
  } catch (error) {
    console.error('Error updating task status:', error)
    return false
  }
}

// delete a manual task from database
export async function deleteManualTask(taskId: number | string): Promise<boolean> {
  try {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.TASKS}/${taskId}`), {
      method: 'DELETE',
    })
    return response.ok
  } catch (error) {
    console.error('Error deleting manual task:', error)
    return false
  }
}

// delete voice task transcription
export async function deleteVoiceTask(taskId: string | number): Promise<boolean> {
  try {
    const filename = extractVoiceFilename(taskId)
    const response = await fetch(`${API_ENDPOINTS.TRANSCRIPTIONS}/${filename}`, {
      method: 'DELETE',
    })
    return response.ok
  } catch (error) {
    console.error('Error deleting voice task:', error)
    return false
  }
}
