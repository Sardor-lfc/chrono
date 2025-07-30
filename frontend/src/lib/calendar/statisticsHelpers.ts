export const getTopEntries = (stats: { [key: string]: number }, limit: number = 3) => {
  const total = Object.values(stats).reduce((sum, val) => sum + val, 0);
  return Object.entries(stats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([name, minutes]) => ({
      name,
      minutes,
      percentage: total > 0 ? Math.round((minutes / total) * 100) : 0
    }));
}; 