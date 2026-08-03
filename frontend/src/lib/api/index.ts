// MAIN API EXPORTS
// This file exports all API functions from different modules
// Use this for easy imports: import { fetchClients, fetchProjects } from '@/lib/api';

// CLIENTS PAGE APIs
export {
  fetchClients,
  createClient,
  updateClient,
  deleteClient
} from './clients/clientsApi';

// PROJECTS PAGE APIs
export {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  getProjectById
} from './projects/projectsApi';

// TEAM DASHBOARD APIs
export {
  fetchTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} from './team/teamApi';

// ANALYTICS PAGE APIs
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

// TIMER APIs
export {
  fetchCurrentTimer,
  startTimer,
  updateTimer,
  stopTimer,
  discardTimer
} from './timer/timerApi';

export type { RunningTimer, StartTimerInput, StoppedTimer } from './timer/timerApi';

// INVOICE APIs
export {
  fetchInvoices,
  fetchUnbilled,
  generateInvoice,
  updateInvoiceStatus,
  voidInvoice,
  deleteInvoice
} from './invoices/invoicesApi';

export type {
  ClientInvoice,
  InvoiceLine,
  InvoiceStatus,
  UnbilledGroup,
  UnbilledPreview,
  GenerateInvoiceInput
} from './invoices/invoicesApi';

// WEEKLY REVIEW APIs
export { fetchWeeklyReview, fillGap } from './review/weeklyReviewApi';
export type { WeekReview, DayReview, DayFlag } from './review/weeklyReviewApi';

// GAMIFICATION APIs
export {
  fetchUserStats,
  fetchAchievements,
  fetchChallenges,
  fetchLeaderboard,
} from './gamification/gamificationApi';

// AUTHENTICATION APIs
export {
  fetchWithAuth,
  checkAuth,
  getUserSession,
  logoutUser
} from './auth/authApi';

// SHARED TYPES
export type {
  ClientEntryDTO,
  TeamMemberDTO,
  ProjectEntryDTO,
  ActivityDTO,
  TimeCategoryDTO,
  TaskEntryDTO,
  SessionWithToken
} from './shared/types';

// TOAST NOTIFICATIONS

export {
  showApiError,
  showApiSuccess,
  showApiLoading,
  dismissToast
} from './apiToast';

// Re-export types from fetchWithRetry
export type {
  ApiError,
  ApiErrorData,
  FieldError,
  RetryConfig
} from './fetchWithRetry';

// Re-export fetch helpers for direct use
export {
  fetchWithRetry,
  fetchGet,
  fetchPost,
  fetchPut,
  fetchPatch,
  fetchDelete
} from './fetchWithRetry';

// ATTACHMENTS APIs
export {
  uploadAttachment,
  getAttachment,
  getProjectAttachments,
  getTaskAttachments,
  deleteAttachment,
  getDownloadUrl,
  fetchAttachmentDownloadUrl,
  formatFileSize,
  getFileIcon
} from './attachments/attachmentsApi';

// MESSAGING APIs
export {
  fetchConversations,
  createConversation,
  getConversation,
  deleteConversation,
  sendMessage,
  markConversationAsRead,
  getUnreadCount,
  fetchAvailableUsers
} from './messaging/messagingApi';

// NOTIFICATIONS APIs
export {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead
} from './notifications/notificationsApi';

// TIMESHEETS APIs
export {
  fetchTimesheets,
  createTimesheet,
  updateTimesheetStatus,
  deleteTimesheet
} from './timesheets/timesheetsApi';

// COMMENTS APIs
export {
  fetchComments,
  createComment,
  deleteComment
} from './comments/commentsApi';

export type {
  CommentPayload,
  CommentApiResponse
} from './comments/commentsApi';

// TASKS APIs
export {
  fetchTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  fetchProjectNames
} from './tasks/tasksApi';

export type {
  TaskApiResponse,
  TaskFormData
} from './tasks/tasksApi';

// VOICE/TRANSCRIPTION APIs
export {
  fetchTranscriptions,
  deleteTranscription,
  fetchVoiceAnalytics,
  transcribeAudio
} from './voice/voiceApi';

export type {
  Transcription,
  VoiceAnalytics
} from './voice/voiceApi';

// SECURITY APIs (2FA, password change)
export {
  getTwoFactorStatus,
  setupTwoFactor,
  disableTwoFactor,
  verifyTwoFactorCode,
  changePassword
} from './security/securityApi';

// SCHEDULE PLANS APIs
export {
  getSchedulePlans,
  createSchedulePlan,
  deleteSchedulePlan,
  getSchedulePlansKey
} from './planning/schedulePlansApi';

export type {
  SchedulePlan,
  CreateSchedulePlanRequest
} from './planning/schedulePlansApi';

// AI DAILY PLAN APIs
export {
  fetchPlanContext,
  generatePlan,
  savePlan,
  fetchTodaysPlan,
  updatePlan,
  deletePlan
} from './dailyPlan/dailyPlanApi';

export type {
  DailyPlan,
  DailyPlanBlock,
  PlanContext
} from './dailyPlan/dailyPlanApi';

// AI COPILOT APIs
export {
  fetchCopilotContext,
  sendChatMessage
} from './copilot/copilotApi';

export type {
  CopilotContext,
  ChatMessage,
  ChatResponse
} from './copilot/copilotApi';
