import { Task } from './types'

// takes a timestamp and convert it to readable format
export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp)
  return date.toLocaleString()
}

// sort tasks by date, newest ones first
export function sortTasksByTimestamp(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.timestamp && b.timestamp) {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    }
    if (a.timestamp) return -1
    if (b.timestamp) return 1
    return (b.id as number) - (a.id as number)
  })
}

// cuts text if its too long and add ...
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

// check if we can edit this task, voice tasks cant be edited
export function canEditTask(task: Task): boolean {
  return task.source === 'manual'
}

// get filename from voice task id by removing the prefix
export function extractVoiceFilename(taskId: string | number): string {
  return taskId.toString().replace('voice_', '')
}

// builds full api url with env variable
export function buildApiUrl(endpoint: string): string {
  return `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`
}
