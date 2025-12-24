// User and profile related types

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  jobTitle?: string;
  company?: string;
  timezone: string;
  dateJoined: string;
  lastLogin: string;
  phoneNumber?: string;
  bio?: string;
}

// Basic user info used in comments, mentions, etc.
export interface UserBasic {
  id: string;
  name: string;
  avatar?: string;
}

// User for starting conversations or mentions
export interface AvailableUser {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  role: string;
  isOnline: boolean;
  department?: string;
}

// Session info for security settings
export interface UserSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

// Gamification stats for a user
export interface UserStats {
  totalPoints: number;
  level: number;
  nextLevelPoints: number;
  currentStreak: number;
  longestStreak: number;
  totalAchievements: number;
  weeklyScore: number;
  rank: number;
  productivity: number;
}

// Leaderboard entry
export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  score: number;
  rank: number;
  badges: string[];
  streak: number;
  weeklyHours: number;
  trend: 'up' | 'down' | 'stable';
}
