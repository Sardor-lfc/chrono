// Team and team member types

import { MemberStatus } from './common';

// Team member entity
export interface TeamMember {
  id: string | number;
  name?: string;
  firstName: string;
  email: string;
  teamOfWork: string;
  dateAdded: string;
  status: MemberStatus;
  currentTask: string;
  hoursToday: number;
  workload: number;
  lastSeen?: string;
  avatar?: string;
}

// Data for creating a team member
export interface TeamMemberFormData {
  firstName: string;
  email: string;
  teamOfWork: string;
}

// Simple team reference
export interface TeamRef {
  id: string;
  name: string;
}

// Team settings in app settings
export interface TeamSettings {
  isAdmin: boolean;
  permissions: {
    addMembers: boolean;
    removeMembers: boolean;
    manageProjects: boolean;
    viewReports: boolean;
    manageSettings: boolean;
  };
  teamSize: number;
  invitations: TeamInvitation[];
}

// Pending team invitation
export interface TeamInvitation {
  id: string;
  email: string;
  role: 'admin' | 'member' | 'viewer';
  status: 'pending' | 'accepted' | 'expired';
  sentDate: string;
  expiryDate: string;
}

// Team view modes
export type DashboardView = 'overview' | 'workload' | 'activity';
