import { useState, useEffect, useCallback, useMemo } from 'react';
import { format, startOfWeek, endOfWeek, addDays, parseISO, isWithinInterval, getWeek, subWeeks } from 'date-fns';
import { fetchAndProcessCalendarData } from '../utils/dataFetcher';
import { calculateDuration } from '@/app/Home/lib/timeHelpers';
import { WeeklySummaryData, ProjectTime, DailyHours, Insight } from '../components/WeeklySummary/types';

// chart colors for projects
const PROJECT_COLORS = ['#4361ee', '#7209b7', '#f72585', '#4cc9f0', '#3a0ca3', '#560bad', '#f77f00', '#06d6a0'];

// check if entry is from this week
const isEntryFromThisWeek = (entry: any): boolean => {
  if (!entry.createdAt) return false;
  try {
    const entryDate = parseISO(entry.createdAt);
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday start
    const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
    return isWithinInterval(entryDate, { start: weekStart, end: weekEnd });
  } catch {
    return false;
  }
};

// check if entry is from last week
const isEntryFromLastWeek = (entry: any): boolean => {
  if (!entry.createdAt) return false;
  try {
    const entryDate = parseISO(entry.createdAt);
    const lastWeekStart = startOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
    const lastWeekEnd = endOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
    return isWithinInterval(entryDate, { start: lastWeekStart, end: lastWeekEnd });
  } catch {
    return false;
  }
};

// get which day of week an entry is from
const getDayOfWeek = (entry: any): string | null => {
  if (!entry.createdAt) return null;
  try {
    const entryDate = parseISO(entry.createdAt);
    return format(entryDate, 'EEE'); // Mon, Tue, etc
  } catch {
    return null;
  }
};

// get duration from entry
const getEntryDuration = (entry: any): number => {
  if (!entry.startTime || !entry.endTime) return 0;
  return calculateDuration(entry.startTime, entry.endTime);
};

// check if category is focus work
const isFocusCategory = (category: string): boolean => {
  const focusCategories = ['Coding', 'Work', 'Study', 'Design', 'Testing', 'Research', 'Development', 'Programming'];
  return focusCategories.some(fc => category.toLowerCase().includes(fc.toLowerCase()));
};

// main hook
export function useWeeklySummary() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rawData, setRawData] = useState<any>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAndProcessCalendarData();
      setRawData(data);
    } catch (err) {
      console.error('Error fetching weekly summary data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load weekly summary');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // calculate all the weekly summary data
  const weeklySummary = useMemo((): WeeklySummaryData | null => {
    if (!rawData) return null;

    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });

    // calculate time distribution by project/client
    const projectHours: { [key: string]: number } = {};
    let totalMinutes = 0;
    let focusMinutes = 0;
    let meetingMinutes = 0;
    let breakMinutes = 0;

    // previous week stats
    let prevWeekMinutes = 0;
    let prevWeekFocusMinutes = 0;

    // daily breakdown
    const dailyMinutes: { [day: string]: number } = {
      'Mon': 0, 'Tue': 0, 'Wed': 0, 'Thu': 0, 'Fri': 0, 'Sat': 0, 'Sun': 0
    };

    // process activities
    (rawData.activities || []).forEach((activity: any) => {
      const duration = getEntryDuration(activity);
      if (duration <= 0) return;

      const category = activity.category || 'Other';

      if (isEntryFromThisWeek(activity)) {
        totalMinutes += duration;
        projectHours[category] = (projectHours[category] || 0) + duration;

        if (isFocusCategory(category)) {
          focusMinutes += duration;
        } else if (category.toLowerCase().includes('meeting')) {
          meetingMinutes += duration;
        } else if (category.toLowerCase().includes('break')) {
          breakMinutes += duration;
        }

        const day = getDayOfWeek(activity);
        if (day && dailyMinutes[day] !== undefined) {
          dailyMinutes[day] += duration;
        }
      }

      if (isEntryFromLastWeek(activity)) {
        prevWeekMinutes += duration;
        if (isFocusCategory(category)) {
          prevWeekFocusMinutes += duration;
        }
      }
    });

    // process client entries
    (rawData.clients || []).forEach((client: any) => {
      const duration = getEntryDuration(client);
      if (duration <= 0) return;

      const clientName = client.client || 'Client Work';

      if (isEntryFromThisWeek(client)) {
        totalMinutes += duration;
        focusMinutes += duration;
        projectHours[clientName] = (projectHours[clientName] || 0) + duration;

        const day = getDayOfWeek(client);
        if (day && dailyMinutes[day] !== undefined) {
          dailyMinutes[day] += duration;
        }
      }

      if (isEntryFromLastWeek(client)) {
        prevWeekMinutes += duration;
        prevWeekFocusMinutes += duration;
      }
    });

    // process tasks
    (rawData.tasks || []).forEach((task: any) => {
      const duration = getEntryDuration(task);
      if (duration <= 0) return;

      const taskProject = task.project || 'Tasks';

      if (isEntryFromThisWeek(task)) {
        totalMinutes += duration;
        focusMinutes += duration;
        projectHours[taskProject] = (projectHours[taskProject] || 0) + duration;

        const day = getDayOfWeek(task);
        if (day && dailyMinutes[day] !== undefined) {
          dailyMinutes[day] += duration;
        }
      }

      if (isEntryFromLastWeek(task)) {
        prevWeekMinutes += duration;
        prevWeekFocusMinutes += duration;
      }
    });

    // process sessions
    (rawData.sessions || []).forEach((session: any) => {
      const duration = getEntryDuration(session);
      if (duration <= 0) return;

      if (isEntryFromThisWeek(session)) {
        totalMinutes += duration;

        if (session.type === 'Meeting') {
          meetingMinutes += duration;
        } else if (session.type === 'Break') {
          breakMinutes += duration;
        } else {
          focusMinutes += duration;
        }

        const day = getDayOfWeek(session);
        if (day && dailyMinutes[day] !== undefined) {
          dailyMinutes[day] += duration;
        }
      }

      if (isEntryFromLastWeek(session)) {
        prevWeekMinutes += duration;
        if (session.type !== 'Break' && session.type !== 'Meeting') {
          prevWeekFocusMinutes += duration;
        }
      }
    });

    // convert to hours
    const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
    const focusHours = Math.round((focusMinutes / 60) * 10) / 10;
    const meetingHours = Math.round((meetingMinutes / 60) * 10) / 10;
    const adminHours = Math.round(((totalMinutes - focusMinutes - meetingMinutes - breakMinutes) / 60) * 10) / 10;
    const prevWeekHours = Math.round((prevWeekMinutes / 60) * 10) / 10;

    // calculate efficiency
    const efficiency = totalMinutes > 0 ? Math.round((focusMinutes / totalMinutes) * 100) : 0;
    const prevEfficiency = prevWeekMinutes > 0 ? Math.round((prevWeekFocusMinutes / prevWeekMinutes) * 100) : 0;

    // build time distribution array
    const timeDistribution: ProjectTime[] = Object.entries(projectHours)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([project, minutes], index) => ({
        project,
        hours: Math.round((minutes / 60) * 10) / 10,
        percentage: totalMinutes > 0 ? Math.round((minutes / totalMinutes) * 100) : 0,
        color: PROJECT_COLORS[index % PROJECT_COLORS.length],
      }));

    // build daily breakdown
    const dailyBreakdown: DailyHours[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => ({
      day,
      hours: Math.round((dailyMinutes[day] / 60) * 10) / 10,
      target: 8,
    }));

    // generate insights based on data
    const insights: Insight[] = [];

    if (efficiency > prevEfficiency) {
      insights.push({
        type: 'positive',
        title: 'Efficiency improved!',
        message: `Your efficiency increased from ${prevEfficiency}% to ${efficiency}% this week. Keep up the great work!`,
      });
    } else if (efficiency < prevEfficiency && prevEfficiency > 0) {
      insights.push({
        type: 'warning',
        title: 'Efficiency dropped',
        message: `Your efficiency decreased from ${prevEfficiency}% to ${efficiency}%. Consider reducing meetings or distractions.`,
      });
    }

    if (meetingHours > 10) {
      insights.push({
        type: 'suggestion',
        title: 'Meeting time is high',
        message: `You spent ${meetingHours}h in meetings. Consider batching meetings or declining non-essential ones.`,
      });
    }

    if (totalHours > 45) {
      insights.push({
        type: 'warning',
        title: 'Long work week',
        message: `You logged ${totalHours}h this week. Make sure to take breaks and maintain work-life balance.`,
      });
    }

    if (focusHours > 25) {
      insights.push({
        type: 'positive',
        title: 'Great focus time!',
        message: `You achieved ${focusHours}h of focused work this week. Excellent productivity!`,
      });
    }

    // if no insights, add a default one
    if (insights.length === 0) {
      insights.push({
        type: 'suggestion',
        title: 'Track more activities',
        message: 'Log more of your daily activities to get personalized productivity insights.',
      });
    }

    return {
      user: {
        name: 'User',
        email: '',
      },
      period: {
        start: format(weekStart, 'MMM d, yyyy'),
        end: format(weekEnd, 'MMM d, yyyy'),
        weekNumber: getWeek(now),
      },
      timeDistribution,
      metrics: {
        totalHours,
        previousWeekHours: prevWeekHours,
        averageHours: Math.round(((totalHours + prevWeekHours) / 2) * 10) / 10,
        focusTime: focusHours,
        meetingTime: meetingHours,
        adminTime: Math.max(0, adminHours),
        efficiency,
        previousEfficiency: prevEfficiency,
      },
      productiveHours: {
        best: { start: '9:00 AM', end: '11:30 AM', label: 'Morning Focus' },
        good: { start: '2:00 PM', end: '4:00 PM', label: 'Afternoon Sprint' },
        low: { start: '12:00 PM', end: '1:30 PM', label: 'Lunch Break' },
      },
      dailyBreakdown,
      achievements: totalHours > 30 ? [
        { name: 'Productive Week', description: 'Logged 30+ hours this week', icon: '🏆', rarity: 'common' as const },
      ] : [],
      streak: {
        current: dailyBreakdown.filter(d => d.hours > 0).length,
        longest: 5,
        type: 'Daily logging',
      },
      insights,
      tasksCompleted: (rawData.tasks || []).filter((t: any) => t.status === 'Completed' && isEntryFromThisWeek(t)).length,
      tasksPending: (rawData.tasks || []).filter((t: any) => t.status !== 'Completed' && isEntryFromThisWeek(t)).length,
      teamComparison: {
        yourHours: totalHours,
        teamAverage: 37.5,
        yourEfficiency: efficiency,
        teamEfficiency: 75,
      },
    };
  }, [rawData]);

  return {
    weeklySummary,
    loading,
    error,
    refetch: fetchData,
  };
}
