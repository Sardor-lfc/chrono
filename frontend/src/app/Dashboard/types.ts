export interface DailyStats {
  totalMinutes: {
    work: number;
    focus: number;
    meetings: number;
    breaks: number;
    other: number;
  };
  clientStats: { [key: string]: number };
  projectStats: { [key: string]: number };
  taskStats: { [key: string]: number };
  categoryStats: { [key: string]: number };
  customCategories: { [key: string]: number };
}

export interface WeeklyData {
  labels: string[];
  focusTime: number[];
  totalTime: number[];
}

export type PeriodType = 'today' | 'week' | 'month'; 