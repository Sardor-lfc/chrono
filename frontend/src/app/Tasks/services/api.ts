import { Task, TaskFormData, VoiceTranscription } from '../types';
import { extractVoiceFilename } from '../utils';
import { VOICE_TASK_DEFAULTS, TASK_STATUS } from '../constants';
import {
  fetchTasks as apiFetchTasks,
  createTask as apiCreateTask,
  updateTask as apiUpdateTask,
  updateTaskStatus as apiUpdateTaskStatus,
  deleteTask as apiDeleteTask,
  fetchProjectNames,
} from '@/lib/api/tasks/tasksApi';
import {
  fetchTranscriptions,
  deleteTranscription,
} from '@/lib/api/voice/voiceApi';

export async function fetchProjects(): Promise<string[]> {
  return fetchProjectNames();
}

export async function fetchManualTasks(): Promise<Task[]> {
  try {
    const data = await apiFetchTasks();
    return data.map(task => ({ ...task, source: 'manual' as const }));
  } catch {
    return [];
  }
}

function convertVoiceToTask(
  transcription: VoiceTranscription,
  availableProjects: string[]
): Task {
  const text = transcription.text.toLowerCase();

  let project = VOICE_TASK_DEFAULTS.PROJECT;
  for (const projectName of availableProjects) {
    if (text.includes(projectName.toLowerCase())) {
      project = projectName;
      break;
    }
  }

  let hoursToSpend = VOICE_TASK_DEFAULTS.HOURS;
  const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hour|hr)/i);
  if (hourMatch) {
    hoursToSpend = parseFloat(hourMatch[1]);
  }

  let team = VOICE_TASK_DEFAULTS.TEAM;
  if (text.includes('design')) team = 'Design';
  else if (text.includes('marketing')) team = 'Marketing';
  else if (text.includes('qa') || text.includes('test')) team = 'QA';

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
  };
}

export async function fetchVoiceTasks(availableProjects: string[]): Promise<Task[]> {
  try {
    const transcriptions = await fetchTranscriptions();
    return transcriptions.map(t => convertVoiceToTask(t, availableProjects));
  } catch {
    return [];
  }
}

export async function createTask(data: TaskFormData): Promise<Task | null> {
  try {
    const newTask = await apiCreateTask(data);
    return { ...newTask, source: 'manual' as const };
  } catch {
    return null;
  }
}

export async function updateTask(
  taskId: number | string,
  data: TaskFormData,
  currentStatus: Task['status']
): Promise<Task | null> {
  try {
    const updated = await apiUpdateTask(taskId, data, currentStatus);
    return { ...updated, source: 'manual' as const };
  } catch {
    return null;
  }
}

export async function updateTaskStatus(
  taskId: number | string,
  newStatus: Task['status']
): Promise<boolean> {
  try {
    await apiUpdateTaskStatus(taskId, newStatus);
    return true;
  } catch {
    return false;
  }
}

export async function deleteManualTask(taskId: number | string): Promise<boolean> {
  try {
    await apiDeleteTask(taskId);
    return true;
  } catch {
    return false;
  }
}

export async function deleteVoiceTask(taskId: string | number): Promise<boolean> {
  const filename = extractVoiceFilename(taskId);
  return deleteTranscription(filename);
}
