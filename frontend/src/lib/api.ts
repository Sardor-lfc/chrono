// =================================
// MAIN API FILE - SIMPLIFIED
// =================================
// This file has been refactored for better organization and maintainability
// All API functions are now organized by their respective pages/features

// For better organization, all API functions have been moved to:
// - Client APIs: /lib/api/clients/clientsApi.ts
// - Team APIs: /lib/api/team/teamApi.ts  
// - Project APIs: /lib/api/projects/projectsApi.ts
// - Analytics APIs: /lib/api/analytics/analyticsApi.ts
// - Auth APIs: /lib/api/auth/authApi.ts
// - Shared Types: /lib/api/shared/types.ts

// =================================
// EASY IMPORTS FOR ALL PAGES
// =================================
// Instead of importing from this file, you can now import directly from the main index:
// import { fetchClients, fetchProjects, fetchTeamMembers } from '@/lib/api'

// Re-export everything from the main index for backward compatibility
export * from './api/index';

// =================================
// QUICK REFERENCE GUIDE
// =================================
/*
📁 FILE STRUCTURE:
├── /lib/api/
│   ├── index.ts                 ← Main exports (use this for imports)
│   ├── shared/types.ts          ← All TypeScript interfaces
│   ├── clients/clientsApi.ts    ← Client page APIs
│   ├── team/teamApi.ts          ← Team Dashboard APIs
│   ├── projects/projectsApi.ts  ← Projects page APIs
│   ├── analytics/analyticsApi.ts← Analytics page APIs
│   └── auth/authApi.ts          ← Authentication APIs

🔥 USAGE EXAMPLES:

// ✅ CLIENTS PAGE:
import { fetchClients, createClient, updateClient, deleteClient } from '@/lib/api'

// ✅ TEAM DASHBOARD:
import { fetchTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember } from '@/lib/api'

// ✅ PROJECTS PAGE:
import { fetchProjects, createProject, updateProject, deleteProject } from '@/lib/api'

// ✅ ANALYTICS PAGE:
import { fetchActivities, fetchTimeCategories, getDailyActivitySummary } from '@/lib/api'

// ✅ AUTHENTICATION:
import { fetchWithAuth, checkAuth, getUserSession } from '@/lib/api'

// ✅ TYPES:
import { ClientEntryDTO, TeamMemberDTO, ProjectEntryDTO, ActivityDTO } from '@/lib/api'


*/
