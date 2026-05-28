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

export const CHART_COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899',
  '#a855f7', '#22c55e', '#fb923c', '#0ea5e9', '#6366f1', '#84cc16',
];

export const formatHours = (minutes: number) => (minutes / 60).toFixed(1);

export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }
  return `${mins}m`;
};

export const calculateDuration = (startTime: string, endTime: string): number => {
  try {
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);

    let startTotal = startHour * 60 + startMinute;
    let endTotal = endHour * 60 + endMinute;

    // handle work that runs past midnight
    if (endTotal < startTotal) {
      endTotal += 24 * 60;
    }

    return endTotal - startTotal;
  } catch (err) {
    console.error('Error calculating duration:', err);
    return 0;
  }
};
