// Analytics and statistics types

import { ProjectProfitability } from './project';

// Daily stats breakdown
export interface DailyStats {
  totalMinutes: {
    work: number;
    focus: number;
    meetings: number;
    breaks: number;
    other: number;
  };
  clientStats: Record<string, number>;
  projectStats: Record<string, number>;
  taskStats: Record<string, number>;
  categoryStats: Record<string, number>;
  customCategories: Record<string, number>;
}

// Weekly chart data
export interface WeeklyData {
  labels: string[];
  workTime: number[];
  freeTime: number[];
}

// Productivity data for charts
export interface ProductivityData {
  labels: string[];
  focusHours: number[];
  unfocusedHours: number[];
}

// Overall metrics for analytics dashboard
export interface OverallMetrics {
  totalRevenue: number;
  totalCost: number;
  totalProfit: number;
  overallMargin: number;
  projects: ProjectProfitability[];
}

// Voice analytics stats
export interface VoiceAnalytics {
  commandsThisWeek: number;
  totalCommands: number;
  webmFiles: number;
  txtFiles: number;
  averageAccuracy: number;
  avgProcessingTime: string;
  timeSaved: string;
  totalSize: number;
}

// Weekly summary metrics
export interface WeeklyMetrics {
  totalHours: number;
  previousWeekHours: number;
  averageHours: number;
  focusTime: number;
  meetingTime: number;
  adminTime: number;
  efficiency: number;
  previousEfficiency: number;
}

// Project time breakdown
export interface ProjectTime {
  project: string;
  hours: number;
  percentage: number;
  color: string;
}

// Daily hours breakdown
export interface DailyHours {
  day: string;
  hours: number;
  target: number;
}

// Streak info
export interface Streak {
  current: number;
  longest: number;
  type: string;
}

// Insight message
export interface Insight {
  type: 'tip' | 'warning' | 'achievement' | 'suggestion';
  title: string;
  message: string;
}

// Team comparison stats
export interface TeamComparison {
  yourHours: number;
  teamAverage: number;
  yourEfficiency: number;
  teamEfficiency: number;
}
