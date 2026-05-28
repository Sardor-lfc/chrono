import { useEffect, useState, useMemo } from 'react';
import { fetchActivities } from '@/lib/api/analytics/analyticsApi';
import type { ActivityDTO } from '@/types';
import { DailyStats, CHART_COLORS, calculateDuration } from './pieChartUtils';

const PRODUCTIVE_CATEGORIES = ['Coding', 'Study', 'Research', 'Design', 'Development', 'Programming', 'Work'];

// loads activities and builds the pie data, falling back to the dailyStats prop when the API has nothing
export function usePieChartData(dailyStats?: DailyStats) {
  const [activities, setActivities] = useState<ActivityDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true);
        setError(null);
        const activityData = await fetchActivities();
        setActivities(activityData);
      } catch (err) {
        console.error('Error loading activities:', err);
        setError('Failed to load activity data');
      } finally {
        setLoading(false);
      }
    };

    loadActivities();
  }, []);

  const activityStats = useMemo(() => {
    const stats: { [key: string]: number } = {};
    activities.forEach(activity => {
      if (!activity.startTime || !activity.endTime) return;
      const duration = calculateDuration(activity.startTime, activity.endTime);
      const category = activity.category || 'Uncategorized';
      stats[category] = (stats[category] || 0) + duration;
    });
    return stats;
  }, [activities]);

  const built = useMemo(() => {
    const activityEntries = Object.entries(activityStats);

    let labels: string[] = [];
    let data: number[] = [];
    let total = 0;
    let focus = 0;

    if (activityEntries.length > 0) {
      labels = activityEntries.map(([name]) => name);
      data = activityEntries.map(([, minutes]) => minutes);
      total = data.reduce((sum, val) => sum + val, 0);
      focus = activityEntries.reduce((sum, [name, minutes]) =>
        PRODUCTIVE_CATEGORIES.some(cat => name.toLowerCase().includes(cat.toLowerCase())) ? sum + minutes : sum, 0);
    } else if (dailyStats?.customCategories && Object.keys(dailyStats.customCategories).length > 0) {
      const entries = Object.entries(dailyStats.customCategories);
      labels = entries.map(([name]) => name);
      data = entries.map(([, minutes]) => minutes);
      total = data.reduce((sum, val) => sum + val, 0);
      focus = entries.reduce((sum, [name, minutes]) =>
        (name.includes('Coding') || name.includes('Study') || name.includes('Research') || name.includes('Design')) ? sum + minutes : sum, 0);
    } else if (dailyStats?.totalMinutes) {
      const stats = dailyStats.totalMinutes;
      labels = ['Deep Focus', 'Meetings', 'Breaks', 'Other'];
      data = [stats.focus, stats.meetings, stats.breaks, stats.other];
      total = data.reduce((sum, val) => sum + val, 0);
      focus = stats.focus;
    } else {
      labels = ['No Data'];
      data = [1];
    }

    const efficiency = total > 0 ? Math.round((focus / total) * 100) : 0;

    return {
      chartData: {
        labels,
        datasets: [{
          label: 'Time Distribution',
          data,
          backgroundColor: CHART_COLORS.slice(0, labels.length),
          borderColor: Array(labels.length).fill('#ffffff'),
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      totalTracked: total,
      focusTime: focus,
      efficiency
    };
  }, [activityStats, dailyStats]);

  return { loading, error, ...built };
}
