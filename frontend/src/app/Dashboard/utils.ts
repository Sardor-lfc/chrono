export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }
  return `${mins}m`;
};

export const calculateEfficiencyRate = (focusTime: number, totalWorkTime: number): number => {
  return totalWorkTime > 0 ? Math.round((focusTime / totalWorkTime) * 100) : 0;
};

export const calculateWeeklyFocusTotal = (weeklyData: { focusTime: number[] }): number => {
  return weeklyData.focusTime.reduce((sum, hours) => sum + hours, 0);
}; 