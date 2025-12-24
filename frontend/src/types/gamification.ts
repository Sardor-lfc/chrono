// Gamification types - achievements, challenges, etc.

// Achievement rarity levels
export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

// Achievement categories
export type AchievementCategory = 'productivity' | 'consistency' | 'collaboration' | 'milestone';

// Challenge types
export type ChallengeType = 'daily' | 'weekly' | 'monthly';

// Challenge difficulty
export type ChallengeDifficulty = 'easy' | 'medium' | 'hard';

// Achievement - something you can unlock
export interface Achievement {
  id: string;
  code: string;
  title: string;
  description: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  iconKey: string;
  currentProgress: number;
  targetValue: number;
  unlocked: boolean;
  unlockedAt?: string;
  pointsReward: number;
  repeatable: boolean;
}

// Simpler achievement for weekly summary
export interface AchievementSummary {
  name: string;
  description: string;
  icon: string;
  rarity: AchievementRarity;
}

// Challenge - time-limited goal
export interface Challenge {
  id: string;
  code: string;
  title: string;
  description: string;
  type: ChallengeType;
  difficulty: ChallengeDifficulty;
  currentProgress: number;
  targetValue: number;
  completed: boolean;
  completedAt?: string;
  rewardPoints: number;
  startDate: string;
  endDate: string;
  active: boolean;
  participants: number;
  iconKey?: string;
}
