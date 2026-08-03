import { useState, useEffect, useCallback, useMemo } from 'react';
import { startOfDay, startOfWeek, isToday, parseISO, isWithinInterval, endOfDay, addDays } from 'date-fns';
import { fetchAndProcessCalendarData } from '../utils/dataFetcher';
import { DailyStats } from '../types';
import { calculateDuration } from '@/app/Home/lib/timeHelpers';

export interface BillableSummary {
  billableHours: number;
  internalHours: number;
  totalHours: number;
  billablePercent: number;
  amount: number;
  untaggedCount: number;
}

interface DashboardData {
  dailyStats: DailyStats;
  weeklyFocusTotal: number;
  billableSummary: BillableSummary;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const EMPTY_BILLABLE: BillableSummary = {
  billableHours: 0,
  internalHours: 0,
  totalHours: 0,
  billablePercent: 0,
  amount: 0,
  untaggedCount: 0,
};

// default empty stats
const EMPTY_DAILY_STATS: DailyStats = {
  totalMinutes: {
    work: 0,
    focus: 0,
    meetings: 0,
    breaks: 0,
    other: 0,
  },
  clientStats: {},
  projectStats: {},
  taskStats: {},
  categoryStats: {},
  customCategories: {},
};

// check if entry was created today
const isEntryFromToday = (entry: any): boolean => {
  if (!entry.createdAt) return false;
  try {
    const entryDate = parseISO(entry.createdAt);
    return isToday(entryDate);
  } catch {
    return false;
  }
};

// check if entry is from this week
const isEntryFromThisWeek = (entry: any): boolean => {
  if (!entry.createdAt) return false;
  try {
    const entryDate = parseISO(entry.createdAt);
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 0 });
    const weekEnd = addDays(weekStart, 7);
    return isWithinInterval(entryDate, { start: weekStart, end: weekEnd });
  } catch {
    return false;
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

// main hook for dashboard data
export function useDashboardData(): DashboardData {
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
      console.error('Error fetching dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // calculate daily stats from today's data
  const dailyStats = useMemo((): DailyStats => {
    if (!rawData) return EMPTY_DAILY_STATS;

    const stats: DailyStats = {
      totalMinutes: { work: 0, focus: 0, meetings: 0, breaks: 0, other: 0 },
      clientStats: {},
      projectStats: {},
      taskStats: {},
      categoryStats: {},
      customCategories: {},
    };

    // process today's activities
    (rawData.activities || []).forEach((activity: any) => {
      if (!isEntryFromToday(activity)) return;

      const duration = getEntryDuration(activity);
      if (duration <= 0) return;

      const category = activity.category || 'Uncategorized';

      // add to category stats
      stats.categoryStats[category] = (stats.categoryStats[category] || 0) + duration;
      stats.customCategories[`Activity: ${category}`] = (stats.customCategories[`Activity: ${category}`] || 0) + duration;

      // categorize by type
      if (isFocusCategory(category)) {
        stats.totalMinutes.work += duration;
        stats.totalMinutes.focus += duration;
      } else if (category.toLowerCase().includes('meeting')) {
        stats.totalMinutes.meetings += duration;
      } else if (category.toLowerCase().includes('break')) {
        stats.totalMinutes.breaks += duration;
      } else {
        stats.totalMinutes.other += duration;
      }
    });

    // process today's client entries
    (rawData.clients || []).forEach((client: any) => {
      if (!isEntryFromToday(client)) return;

      const duration = getEntryDuration(client);
      if (duration <= 0) return;

      const clientName = client.client || 'Unknown Client';
      stats.clientStats[clientName] = (stats.clientStats[clientName] || 0) + duration;
      stats.customCategories[`Client: ${clientName}`] = (stats.customCategories[`Client: ${clientName}`] || 0) + duration;
      stats.totalMinutes.work += duration;
    });

    // process today's task entries
    (rawData.tasks || []).forEach((task: any) => {
      if (!isEntryFromToday(task)) return;

      const duration = getEntryDuration(task);
      if (duration <= 0) return;

      const taskName = task.taskName || 'Unknown Task';
      stats.taskStats[taskName] = (stats.taskStats[taskName] || 0) + duration;
      stats.customCategories[`Task: ${taskName}`] = (stats.customCategories[`Task: ${taskName}`] || 0) + duration;
      stats.totalMinutes.work += duration;
      stats.totalMinutes.focus += duration;
    });

    // process today's sessions
    (rawData.sessions || []).forEach((session: any) => {
      if (!isEntryFromToday(session)) return;

      const duration = getEntryDuration(session);
      if (duration <= 0) return;

      const sessionType = session.type || 'Work';
      stats.customCategories[`Session: ${sessionType}`] = (stats.customCategories[`Session: ${sessionType}`] || 0) + duration;

      if (sessionType === 'Meeting') {
        stats.totalMinutes.meetings += duration;
      } else if (sessionType === 'Break') {
        stats.totalMinutes.breaks += duration;
      } else if (sessionType === 'Work' || sessionType === 'Focus') {
        stats.totalMinutes.work += duration;
        stats.totalMinutes.focus += duration;
      } else {
        stats.totalMinutes.other += duration;
      }
    });

    return stats;
  }, [rawData]);

  // calculate weekly focus total
  const weeklyFocusTotal = useMemo((): number => {
    if (!rawData) return 0;

    let totalFocusMinutes = 0;

    // sum focus time from activities this week
    (rawData.activities || []).forEach((activity: any) => {
      if (!isEntryFromThisWeek(activity)) return;

      const duration = getEntryDuration(activity);
      const category = activity.category || '';

      if (isFocusCategory(category)) {
        totalFocusMinutes += duration;
      }
    });

    // sum focus time from tasks this week
    (rawData.tasks || []).forEach((task: any) => {
      if (!isEntryFromThisWeek(task)) return;
      totalFocusMinutes += getEntryDuration(task);
    });

    // sum focus sessions this week
    (rawData.sessions || []).forEach((session: any) => {
      if (!isEntryFromThisWeek(session)) return;
      if (session.type === 'Work' || session.type === 'Focus') {
        totalFocusMinutes += getEntryDuration(session);
      }
    });

    return totalFocusMinutes / 60; // return hours
  }, [rawData]);

  // total hours is what people track, billable hours is what they get paid for, and
  // those two numbers are usually further apart than anyone expects
  const billableSummary = useMemo((): BillableSummary => {
    if (!rawData) return EMPTY_BILLABLE;

    let billableMinutes = 0;
    let internalMinutes = 0;
    let amount = 0;
    let untaggedCount = 0;

    (rawData.activities || []).forEach((activity: any) => {
      if (!isEntryFromThisWeek(activity)) return;

      const duration = getEntryDuration(activity);
      if (duration <= 0) return;

      if (activity.billable) {
        billableMinutes += duration;
        if (activity.rateSnapshot) amount += (duration / 60) * activity.rateSnapshot;
      } else {
        internalMinutes += duration;
      }

      if (!activity.projectName && !activity.clientName) untaggedCount++;
    });

    const totalMinutes = billableMinutes + internalMinutes;
    const round = (value: number) => Math.round(value * 10) / 10;

    return {
      billableHours: round(billableMinutes / 60),
      internalHours: round(internalMinutes / 60),
      totalHours: round(totalMinutes / 60),
      billablePercent: totalMinutes > 0 ? Math.round((billableMinutes / totalMinutes) * 100) : 0,
      amount: Math.round(amount * 100) / 100,
      untaggedCount,
    };
  }, [rawData]);

  return {
    dailyStats,
    weeklyFocusTotal,
    billableSummary,
    loading,
    error,
    refetch: fetchData,
  };
}
