// Gamification types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type {
  Achievement,
  Challenge,
  AchievementRarity,
  AchievementCategory,
  ChallengeType,
  ChallengeDifficulty,
} from '@/types/gamification';

export type { UserStats, LeaderboardEntry } from '@/types/user';