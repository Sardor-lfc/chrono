import { Message, ProjectRisk, TeamMemberWorkload, QuickInsight, SuggestedQuestion } from './types'

export const mockProjectRisks: ProjectRisk[] = [
  {
    projectId: '1',
    projectName: 'Mobile App Redesign',
    riskLevel: 'high',
    daysUntilDeadline: 3,
    completionPercentage: 45,
    blockedTasks: 2,
    reason: '2 blocked tasks waiting on design approval'
  },
  {
    projectId: '2',
    projectName: 'API Migration',
    riskLevel: 'medium',
    daysUntilDeadline: 12,
    completionPercentage: 68,
    blockedTasks: 0,
    reason: 'John logged 0 hours this week - possible blocker'
  },
  {
    projectId: '3',
    projectName: 'Dashboard Analytics',
    riskLevel: 'low',
    daysUntilDeadline: 21,
    completionPercentage: 82,
    blockedTasks: 0,
    reason: 'On track'
  }
]

export const mockTeamWorkload: TeamMemberWorkload[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    hoursThisWeek: 45,
    capacity: 40,
    utilizationPercent: 112,
    currentTasks: 8,
    status: 'overloaded'
  },
  {
    id: '2',
    name: 'John Smith',
    hoursThisWeek: 32,
    capacity: 40,
    utilizationPercent: 80,
    currentTasks: 4,
    status: 'optimal'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    hoursThisWeek: 18,
    capacity: 40,
    utilizationPercent: 45,
    currentTasks: 2,
    status: 'underloaded'
  }
]

export const mockQuickInsights: QuickInsight[] = [
  {
    type: 'risk',
    title: 'At-Risk Projects',
    value: 2,
    severity: 'warning'
  },
  {
    type: 'workload',
    title: 'Overloaded Members',
    value: 1,
    severity: 'danger'
  },
  {
    type: 'deadline',
    title: 'Due This Week',
    value: 3,
    severity: 'info'
  },
  {
    type: 'achievement',
    title: 'Tasks Completed',
    value: 24,
    trend: 'up',
    severity: 'success'
  }
]

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: '1',
    text: 'Which projects are at risk of missing their deadline?',
    category: 'projects',
    icon: '🎯'
  },
  {
    id: '2',
    text: "Who's overloaded on the team this week?",
    category: 'team',
    icon: '👥'
  },
  {
    id: '3',
    text: 'What should I focus on today?',
    category: 'tasks',
    icon: '✅'
  },
  {
    id: '4',
    text: "Summarize this week's team productivity",
    category: 'analytics',
    icon: '📊'
  },
  {
    id: '5',
    text: 'Show me blocked tasks that need attention',
    category: 'tasks',
    icon: '🚧'
  },
  {
    id: '6',
    text: 'Which projects are over budget?',
    category: 'projects',
    icon: '💰'
  }
]

export const mockResponses: Record<string, string> = {
  'risk': `Based on current data, **2 projects** need attention:

### 1. Mobile App Redesign - HIGH RISK 🔴
- **3 days** until deadline, only **45%** complete
- 2 blocked tasks waiting on Sarah's design approval
- **Recommendation:** Reassign blocked tasks or extend deadline by 1 week

### 2. API Migration - MEDIUM RISK 🟡
- On track overall but John logged **0 hours** this week
- May indicate blocker or context switching issues
- **Recommendation:** Check in with John to identify blockers

### Projects on Track ✅
- Dashboard Analytics (82% complete, 21 days remaining)
- Client Portal Refresh (91% complete, 5 days remaining)`,

  'overloaded': `### Team Workload Analysis

**1 team member is currently overloaded:**

#### Sarah Chen - ⚠️ OVERLOADED
- **45 hours** logged this week (112% capacity)
- Carrying **8 active tasks**
- Working on: Mobile App Redesign, API Migration
- **Risk:** Potential burnout, quality may suffer

#### Recommendations:
1. Reassign 2-3 tasks from Sarah to Mike (45% utilized)
2. Consider pushing non-critical deadlines
3. Schedule a 1:1 to discuss workload

#### Available Capacity:
- **Mike Johnson** - 22 hours available (55% free)
- **John Smith** - 8 hours available (20% free)`,

  'focus': `### Your Focus Areas for Today

Based on deadlines, priorities, and dependencies:

**🔴 High Priority**
1. **Review Sarah's design mockups** - Blocking 2 tasks on Mobile App
2. **API endpoint testing** - Due tomorrow, 3 hours remaining

**🟡 Medium Priority**
3. **Update project documentation** - Due in 3 days
4. **Team standup prep** - 30 mins before 10am meeting

**💡 Quick Wins**
5. **Close 3 completed PR reviews** - ~15 mins each
6. **Respond to client feedback** - In inbox since yesterday

*Estimated focus time needed: 6.5 hours*`,

  'summary': `### Weekly Team Productivity Summary

**📅 Week of Jan 13-19, 2026**

#### Hours & Output
| Metric | This Week | Last Week | Change |
|--------|-----------|-----------|--------|
| Total Hours | 142h | 138h | +3% |
| Tasks Completed | 24 | 19 | +26% |
| PRs Merged | 12 | 8 | +50% |

#### Highlights ✨
- **Dashboard Analytics** reached 82% completion
- Team velocity increased by **26%**
- Zero rollbacks or critical bugs

#### Areas of Concern ⚠️
- Sarah at 112% utilization (risk of burnout)
- Mobile App Redesign falling behind schedule
- 2 tasks blocked for >3 days

#### Recommendations
1. Redistribute Sarah's workload to Mike
2. Escalate design approval blockers
3. Schedule mid-sprint review for Mobile App`,

  'blocked': `### Blocked Tasks Requiring Attention

Found **4 blocked tasks** across 2 projects:

#### Mobile App Redesign
| Task | Blocked Since | Waiting On | Impact |
|------|---------------|------------|--------|
| Homepage UI Implementation | 3 days | Design approval from Sarah | Blocks 2 downstream tasks |
| Navigation Component | 2 days | Homepage UI | Blocks final integration |

#### API Migration
| Task | Blocked Since | Waiting On | Impact |
|------|---------------|------------|--------|
| Auth Service Integration | 1 day | Security review | Blocks deployment |
| Rate Limiting Config | 1 day | Auth Service | Blocks API launch |

**Quick Actions:**
1. Ping Sarah for design review (Slack: @sarah.chen)
2. Schedule security review with DevOps
3. Consider parallel work on non-blocked items`,

  'budget': `### Budget Status Overview

#### Over Budget 🔴
**1. Mobile App Redesign**
- Budget: 200 hours | Spent: 234 hours (**+17%**)
- Remaining work estimate: 45 hours
- **Projected overage:** 79 hours (40% over budget)
- Cause: Scope creep on animations, 2 design iterations

#### Near Budget Limit 🟡
**2. API Migration**
- Budget: 150 hours | Spent: 132 hours (88%)
- Remaining work: 25 hours
- **Projected:** 5 hours over budget
- Action: Possible if we skip nice-to-have caching layer

#### Under Budget ✅
**3. Dashboard Analytics** - 72% of budget used
**4. Client Portal** - 65% of budget used

**Recommendation:** Flag Mobile App budget with stakeholders before it grows further.`
}

export const initialMessages: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: `Hey! I'm your AI Project Copilot. I can help you understand your projects, team workload, and what needs attention.

Try asking me things like:
- "Which projects are at risk?"
- "Who's overloaded this week?"
- "What should I focus on today?"

What would you like to know?`,
    timestamp: new Date()
  }
]
