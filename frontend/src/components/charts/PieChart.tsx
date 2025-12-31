"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { fetchActivities } from '@/lib/api/analytics/analyticsApi';
import type { ActivityDTO } from '@/types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface DailyStats {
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

interface PieChartProps {
  dailyStats?: DailyStats;
}

// convert minutes to hours string
const formatHours = (minutes: number) => {
  return (minutes / 60).toFixed(1);
};

// format duration as "2h 30m"
const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }
  return `${mins}m`;
};

// calculate minutes between start and end time
const calculateDuration = (startTime: string, endTime: string): number => {
  try {
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);

    let startTotal = startHour * 60 + startMinute;
    let endTotal = endHour * 60 + endMinute;

    // handle overnight work
    if (endTotal < startTotal) {
      endTotal += 24 * 60;
    }

    return endTotal - startTotal;
  } catch (error) {
    console.error('Error calculating duration:', error);
    return 0;
  }
};

// chart colors
const CHART_COLORS = [
  'rgb(59, 130, 246)',   // Blue
  'rgb(16, 185, 129)',   // Emerald
  'rgb(245, 158, 11)',   // Amber
  'rgb(139, 92, 246)',   // Violet
  'rgb(239, 68, 68)',    // Red
  'rgb(236, 72, 153)',   // Pink
  'rgb(168, 85, 247)',   // Purple
  'rgb(34, 197, 94)',    // Green
  'rgb(251, 146, 60)',   // Orange
  'rgb(14, 165, 233)',   // Sky
  'rgb(99, 102, 241)',   // Indigo
  'rgb(132, 204, 22)',   // Lime
];

export default function PieChart({ dailyStats }: PieChartProps) {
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

  // calculate stats from activities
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

  // build chart data - use API data if available, otherwise use dailyStats prop
  const { chartData, totalTracked, focusTime, efficiency } = useMemo(() => {
    const activityEntries = Object.entries(activityStats);
    const hasApiData = activityEntries.length > 0;

    let labels: string[] = [];
    let data: number[] = [];
    let total = 0;
    let focus = 0;

    if (hasApiData) {
      // use real API data
      labels = activityEntries.map(([name]) => name);
      data = activityEntries.map(([, minutes]) => minutes);
      total = data.reduce((sum, val) => sum + val, 0);

      // calculate focus time from productive categories
      focus = activityEntries.reduce((sum, [name, minutes]) => {
        const productiveCategories = ['Coding', 'Study', 'Research', 'Design', 'Development', 'Programming', 'Work'];
        if (productiveCategories.some(cat => name.toLowerCase().includes(cat.toLowerCase()))) {
          return sum + minutes;
        }
        return sum;
      }, 0);
    } else if (dailyStats?.customCategories && Object.keys(dailyStats.customCategories).length > 0) {
      // fallback to custom categories from dailyStats
      const entries = Object.entries(dailyStats.customCategories);
      labels = entries.map(([name]) => name);
      data = entries.map(([, minutes]) => minutes);
      total = data.reduce((sum, val) => sum + val, 0);

      focus = entries.reduce((sum, [name, minutes]) => {
        if (name.includes('Coding') || name.includes('Study') || name.includes('Research') || name.includes('Design')) {
          return sum + minutes;
        }
        return sum;
      }, 0);
    } else if (dailyStats?.totalMinutes) {
      // fallback to basic time breakdown
      const stats = dailyStats.totalMinutes;
      labels = ['Deep Focus', 'Meetings', 'Breaks', 'Other'];
      data = [stats.focus, stats.meetings, stats.breaks, stats.other];
      total = data.reduce((sum, val) => sum + val, 0);
      focus = stats.focus;
    } else {
      // no data at all - show empty state
      labels = ['No Data'];
      data = [1];
      total = 0;
      focus = 0;
    }

    const efficiencyRate = total > 0 ? Math.round((focus / total) * 100) : 0;

    return {
      chartData: {
        labels,
        datasets: [{
          label: 'Time Distribution',
          data,
          backgroundColor: CHART_COLORS.slice(0, labels.length),
          borderColor: Array(labels.length).fill('rgb(255, 255, 255)'),
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      totalTracked: total,
      focusTime: focus,
      efficiency: efficiencyRate
    };
  }, [activityStats, dailyStats]);

  if (loading) {
    return (
      <div className="h-full flex flex-col space-y-6">
        <div className="flex-1 flex gap-6 items-center">
          <div className="flex-1 space-y-3">
            <div className="text-center p-8">
              <div className="text-gray-500">Loading activity data...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !dailyStats) {
    return (
      <div className="h-full flex flex-col space-y-6">
        <div className="flex-1 flex gap-6 items-center">
          <div className="flex-1 space-y-3">
            <div className="text-center p-8">
              <div className="text-red-500">{error}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Main Content - Chart on Right, Legend on Left */}
      <div className="flex-1 flex gap-6 items-center">
        {/* Legend - Left Side */}
        <div className="flex-1 space-y-3">
          {chartData.labels.map((label: string, index: number) => {
            const value = chartData.datasets[0].data[index] as number;
            const hours = formatHours(value);
            const percentage = totalTracked > 0 ? Math.round((value / totalTracked) * 100) : 0;

            // skip "No Data" placeholder in legend
            if (label === 'No Data') {
              return (
                <div key={label} className="text-center p-4 text-gray-500">
                  No time tracked yet. Start tracking to see your distribution.
                </div>
              );
            }

            return (
              <div
                key={label}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 hover:bg-gray-100/80 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: (chartData.datasets[0].backgroundColor as string[])[index] }}
                  ></div>
                  <span className="font-medium text-gray-900">{label}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{hours}h</div>
                  <div className="text-xs text-gray-500">{percentage}%</div>
                </div>
              </div>
            );
          })}

          {/* Summary Stats */}
          {totalTracked > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-blue-50/80 rounded-xl">
                  <div className="text-lg font-bold text-blue-700">{formatDuration(totalTracked)}</div>
                  <div className="text-blue-600 text-xs font-medium">Total Tracked</div>
                </div>
                <div className="text-center p-3 bg-emerald-50/80 rounded-xl">
                  <div className="text-lg font-bold text-emerald-700">{efficiency}%</div>
                  <div className="text-emerald-600 text-xs font-medium">Focus Rate</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pie Chart - Right Side */}
        <div className="relative w-[200px] h-[200px] flex-shrink-0">
          <Pie
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: true,
              cutout: '40%',
              plugins: {
                legend: {
                  display: false
                },
                tooltip: {
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  titleColor: '#1f2937',
                  bodyColor: '#1f2937',
                  borderColor: '#e5e7eb',
                  borderWidth: 1,
                  cornerRadius: 12,
                  displayColors: true,
                  callbacks: {
                    label: (context) => {
                      const value = context.raw as number;
                      const hours = formatHours(value);
                      const percentage = totalTracked > 0 ? ((value / totalTracked) * 100).toFixed(0) : '0';
                      return `${context.label}: ${hours}h (${percentage}%)`;
                    }
                  }
                }
              },
              elements: {
                arc: {
                  borderRadius: 8
                }
              }
            }}
          />
          {/* Center Label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{formatHours(focusTime)}h</div>
              <div className="text-gray-500 text-xs font-medium">Focus</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('openPDFReports'))}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View Detailed Report
        </button>
      </div>
    </div>
  );
}
