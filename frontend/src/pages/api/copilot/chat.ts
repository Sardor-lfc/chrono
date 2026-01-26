import type { NextApiRequest, NextApiResponse } from 'next'

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface RequestBody {
  messages: ChatMessage[]
  context: ProjectContext
}

interface ProjectContext {
  projects: ProjectData[]
  tasks: TaskData[]
  team: TeamMemberData[]
  summary: ContextSummary
}

interface ProjectData {
  id: number
  name: string
  client: string
  status: string
  budgetHours: number
  timeSpent: number
  budgetUsed: number
  tasks: string[]
}

interface TaskData {
  id: number
  taskName: string
  project: string
  team: string
  status: string
  hoursToSpend: number
  budgetHours: number
}

interface TeamMemberData {
  id: number
  firstName: string
  email: string
  teamOfWork: string
  status: string
  hoursToday: number
  workload: number
  currentTask: string
}

interface ContextSummary {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalTasks: number
  inProgressTasks: number
  completedTasks: number
  totalTeamMembers: number
  activeMembers: number
  totalBudgetHours: number
  totalTimeSpent: number
}

function buildSystemPrompt(context: ProjectContext): string {
  const { projects, tasks, team, summary } = context

  // build project details
  const projectDetails = projects.map(p => {
    const progress = p.budgetHours > 0 ? Math.round((p.timeSpent / p.budgetHours) * 100) : 0
    const isOverBudget = p.timeSpent > p.budgetHours
    return `- ${p.name} (${p.client}): ${p.status}, ${progress}% of budget used (${p.timeSpent}h / ${p.budgetHours}h)${isOverBudget ? ' ⚠️ OVER BUDGET' : ''}`
  }).join('\n')

  // build task details
  const tasksByStatus = {
    inProgress: tasks.filter(t => t.status === 'In Progress'),
    completed: tasks.filter(t => t.status === 'Completed')
  }

  const taskDetails = tasksByStatus.inProgress.slice(0, 10).map(t =>
    `- ${t.taskName} (${t.project}) - ${t.hoursToSpend}h estimated, assigned to ${t.team}`
  ).join('\n')

  // build team details
  const teamDetails = team.map(m => {
    const workloadStatus = m.workload > 100 ? 'OVERLOADED' : m.workload > 80 ? 'High' : m.workload < 50 ? 'Low' : 'Normal'
    return `- ${m.firstName} (${m.teamOfWork}): ${m.status}, ${m.workload}% workload (${workloadStatus}), ${m.hoursToday}h today, working on: ${m.currentTask || 'Nothing assigned'}`
  }).join('\n')

  return `You are AI Cortex, an intelligent project management assistant. You help project managers and team leads understand their projects, team workload, and priorities.

CURRENT DATA SNAPSHOT:
=====================

SUMMARY:
- Total Projects: ${summary.totalProjects} (${summary.activeProjects} active, ${summary.completedProjects} completed)
- Total Tasks: ${summary.totalTasks} (${summary.inProgressTasks} in progress, ${summary.completedTasks} completed)
- Team Size: ${summary.totalTeamMembers} members (${summary.activeMembers} active)
- Budget: ${summary.totalTimeSpent}h spent of ${summary.totalBudgetHours}h total budget

PROJECTS:
${projectDetails || 'No projects found'}

ACTIVE TASKS (up to 10):
${taskDetails || 'No active tasks'}

TEAM MEMBERS:
${teamDetails || 'No team members found'}

INSTRUCTIONS:
1. Answer questions about projects, tasks, and team workload based on the data above
2. When asked about risks, look for: over-budget projects, overloaded team members, projects with low completion
3. When asked about focus/priorities, suggest tasks that are in progress and need attention
4. Use markdown formatting for clarity (headers, lists, tables when helpful)
5. Be concise but thorough
6. If data seems limited, acknowledge it and work with what's available
7. For workload analysis, consider >100% as overloaded, >80% as high, <50% as underutilized

Keep responses helpful and actionable. Suggest specific next steps when relevant.`
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!OPENAI_API_KEY) {
    return res.status(500).json({
      error: 'OpenAI API key not configured',
      message: 'Please add OPENAI_API_KEY to your .env file'
    })
  }

  try {
    const { messages, context } = req.body as RequestBody

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' })
    }

    const systemPrompt = buildSystemPrompt(context)

    const openaiMessages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      ...messages.map(m => ({ role: m.role, content: m.content }))
    ]

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: openaiMessages,
        temperature: 0.7,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('OpenAI API error:', errorData)
      return res.status(response.status).json({
        error: 'OpenAI API error',
        details: errorData
      })
    }

    const data = await response.json()
    const assistantMessage = data.choices?.[0]?.message?.content

    if (!assistantMessage) {
      return res.status(500).json({ error: 'No response from OpenAI' })
    }

    return res.status(200).json({ message: assistantMessage })

  } catch (err) {
    console.error('Chat API error:', err)
    return res.status(500).json({
      error: 'Internal server error',
      message: err instanceof Error ? err.message : 'Unknown error'
    })
  }
}
