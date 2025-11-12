// =================================
// MAIN API EXPORTS
// =================================
// This file exports all API functions from different modules
// Use this for easy imports: import { fetchClients, fetchProjects } from '@/lib/api';

// -------------------------
// CLIENTS PAGE APIs
// -------------------------
export {
  fetchClients,
  createClient,
  updateClient,
  deleteClient
} from './clients/clientsApi';

// -------------------------
// PROJECTS PAGE APIs
// -------------------------
export {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  getProjectById
} from './projects/projectsApi';

// -------------------------
// TEAM DASHBOARD APIs
// -------------------------
export {
  fetchTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} from './team/teamApi';

// -------------------------
// ANALYTICS PAGE APIs
// -------------------------
export {
  fetchActivities,
  createActivity,
  fetchTimeCategories,
  getDailyActivitySummary
} from './analytics/analyticsApi';

export {
  fetchCalendarData,
  fetchActivities as fetchCalendarActivities,
  fetchClients as fetchCalendarClients,
  fetchProjects as fetchCalendarProjects,
  fetchTasks as fetchCalendarTasks,
  fetchSessions as fetchCalendarSessions,
  createActivity as createCalendarActivity,
  createClientEntry as createCalendarClientEntry,
  createProjectEntry as createCalendarProjectEntry,
  createTaskEntry as createCalendarTaskEntry,
  createSession as createCalendarSession
} from './calendar/calendarApi';

// -------------------------
// GAMIFICATION APIs
// -------------------------
export {
  fetchUserStats,
  fetchAchievements,
  fetchChallenges,
  fetchLeaderboard,
} from './gamification/gamificationApi';

// -------------------------
// AUTHENTICATION APIs
// -------------------------
export {
  fetchWithAuth,
  checkAuth,
  getUserSession,
  logoutUser
} from './auth/authApi';

// -------------------------
// SHARED TYPES
// -------------------------
export type {
  ClientEntryDTO,
  TeamMemberDTO,
  ProjectEntryDTO,
  ActivityDTO,
  TimeCategoryDTO,
  TaskEntryDTO,
  SessionWithToken
} from './shared/types';

// -------------------------
// USAGE EXAMPLES
// -------------------------
/*
// For Clients page:
import { fetchClients, createClient, ClientEntryDTO } from '@/lib/api';

// For Projects page:
import { fetchProjects, updateProject, ProjectEntryDTO } from '@/lib/api';

// For Team Dashboard:
import { fetchTeamMembers, deleteTeamMember, TeamMemberDTO } from '@/lib/api';

// For Analytics page:
import { fetchTimeCategories, getDailyActivitySummary } from '@/lib/api';

// For Authentication:
import { fetchWithAuth, checkAuth } from '@/lib/api';
*/ 