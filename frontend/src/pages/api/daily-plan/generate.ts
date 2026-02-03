import type { NextApiRequest, NextApiResponse } from 'next'

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

interface PlanContext {
  tasks: TaskItem[]
  projects: ProjectItem[]
  team: TeamItem[]
}

interface TaskItem {
  id: number
  taskName: string
  project: string
  status: string
  hoursToSpend: number
  budgetHours: number
  team: string
}

interface ProjectItem {
  id: number
  name: string
  status: string
  budgetHours: number
  timeSpent: number
  budgetUsed: number
}

interface TeamItem {
  id: number
  firstName: string
  workload: number
  hoursToday: number
  currentTask: string
}

function buildPlanningPrompt(context: PlanContext): string {
  const openTasks = context.tasks
    .filter(t => t.status !== 'Completed')
    .map(t => {
      const proj = context.projects.find(p => p.name === t.project)
      const budgetPct = proj && proj.budgetHours > 0
        ? Math.round((proj.timeSpent / proj.budgetHours) * 100)
        : 0
      const urgent = budgetPct > 75 ? ' [HIGH PRIORITY - project over 75% budget]' : ''
      return `- ${t.taskName} | Project: ${t.project} | Est: ${t.hoursToSpend}h | Budget: ${t.budgetHours}h${urgent}`
    })
    .join('\n')

  const projectSummary = context.projects
    .filter(p => p.status !== 'completed')
    .map(p => {
      const pct = p.budgetHours > 0 ? Math.round((p.timeSpent / p.budgetHours) * 100) : 0
      return `- ${p.name}: ${pct}% budget used (${p.timeSpent}h / ${p.budgetHours}h)`
    })
    .join('\n')

  return `You are a daily work planner. Given a list of open tasks and project data, create a structured daily schedule.

RULES:
- Work hours: 09:00 to 17:00
- Lunch break: 12:00 to 13:00 (always include this)
- Add a 15-minute break every ~2 hours of focused work
- Schedule high-focus/high-priority tasks in the morning (09:00-12:00)
- Group tasks by project when possible
- Each block should be between 30 minutes and 2 hours
- If there are more tasks than fit in a day, pick the most important ones

OPEN TASKS:
${openTasks || 'No open tasks found'}

PROJECT BUDGETS:
${projectSummary || 'No active projects'}

Respond ONLY with valid JSON (no markdown, no backticks). Use this exact structure:
{
  "summary": "Brief 1-2 sentence overview of the day plan",
  "totalPlannedHours": 8,
  "blocks": [
    {
      "taskName": "Task name here",
      "project": "Project name",
      "startTime": "09:00",
      "endTime": "10:30",
      "estimatedHours": 1.5,
      "priority": "high",
      "reason": "Short reason why this is scheduled here",
      "sortOrder": 0
    }
  ]
}

Priority must be one of: "high", "medium", "low".
Include the lunch break as a block with taskName "Lunch Break" and project "Break".
Include short breaks with taskName "Break" and project "Break".`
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
    const context = req.body as PlanContext

    if (!context || !context.tasks) {
      return res.status(400).json({ error: 'Plan context with tasks is required' })
    }

    const systemPrompt = buildPlanningPrompt(context)

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: 'Create my daily plan for today based on the open tasks and project data.' }
        ],
        temperature: 0.3,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}))
      console.error('OpenAI API error:', errData)
      return res.status(response.status).json({ error: 'OpenAI API error', details: errData })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      return res.status(500).json({ error: 'No response from OpenAI' })
    }

    // parse the JSON response, stripping any accidental markdown wrapping
    const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const plan = JSON.parse(cleaned)

    return res.status(200).json(plan)
  } catch (err) {
    console.error('Daily plan generation error:', err)
    return res.status(500).json({
      error: 'Failed to generate daily plan',
      message: err instanceof Error ? err.message : 'Unknown error'
    })
  }
}
