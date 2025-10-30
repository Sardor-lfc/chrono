"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { fetchActivities } from '@/lib/api/analytics/analyticsApi';
import { ActivityDTO } from '@/lib/api/shared/types';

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

// Helper function to format minutes to hours
const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }
  return `${mins}m`;
};

const formatHours = (minutes: number) => {
  return (minutes / 60).toFixed(1);
};

// Helper function to calculate duration between two time strings
const calculateDuration = (startTime: string, endTime: string): number => {
  try {
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);
    const diffMs = end.getTime() - start.getTime();
    return Math.round(diffMs / (1000 * 60)); // Return minutes
  } catch (error) {
    console.error('Error calculating duration:', error);
    return 0;
  }
};

export default function PieChart({ dailyStats }: PieChartProps) {
  const [activities, setActivities] = useState<ActivityDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true);
        const activityData = await fetchActivities();
        setActivities(activityData);
      } catch (err) {
        setError('Failed to load activity data');
        console.error('Error loading activities:', err);
      } finally {
        setLoading(false);
      }
    };

    loadActivities();
  }, []);

  // ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
  // Memoize activity stats calculation to prevent recalculation on every render
  const activityStats = useMemo(() => {
    return activities.reduce((acc, activity) => {
      const duration = calculateDuration(activity.startTime, activity.endTime);
      const category = activity.category || 'Uncategorized';

      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += duration;

      return acc;
    }, {} as { [key: string]: number });
  }, [activities]);

  // Memoize colors array (this is a constant but good practice)
  const colors = useMemo(() => [
    'rgb(59, 130, 246)',   // Blue-500
    'rgb(16, 185, 129)',   // Emerald-500
    'rgb(245, 158, 11)',   // Amber-500
    'rgb(139, 92, 246)',   // Violet-500
    'rgb(239, 68, 68)',    // Red-500
    'rgb(236, 72, 153)',   // Pink-500
    'rgb(168, 85, 247)',   // Purple-500
    'rgb(34, 197, 94)',    // Green-500
    'rgb(251, 146, 60)',   // Orange-500
    'rgb(14, 165, 233)',   // Sky-500
    'rgb(99, 102, 241)',   // Indigo-500
    'rgb(132, 204, 22)',   // Lime-500
  ], []);

  // Memoize activity entries and total tracked time
  const activityEntries = useMemo(() => Object.entries(activityStats), [activityStats]);
  const totalTracked = useMemo(() => Object.values(activityStats).reduce((sum, val) => sum + val, 0), [activityStats]);

  // Memoize chart data to prevent expensive recalculations
  const { chartData, displayFocusTime, efficiency } = useMemo(() => {
    let data;
    let focusTime;
    let efficiencyRate;

    // Show fallback data if no activities
    if (activityEntries.length === 0) {
      const customCategories = dailyStats?.customCategories || {};
      const stats = dailyStats?.totalMinutes || {
        work: 0,
        focus: 0,
        meetings: 0,
        breaks: 0,
        other: 0
      };

      const categoryEntries = Object.entries(customCategories);
      const totalWork = stats.work;

      if (categoryEntries.length === 0) {
        data = {
          labels: ['Deep Focus', 'Meetings', 'Breaks', 'Other'],
          datasets: [{
            label: 'Time Distribution',
            data: [stats.focus, stats.meetings, stats.breaks, stats.other],
            backgroundColor: colors.slice(0, 4),
            borderColor: Array(4).fill('rgb(255, 255, 255)'),
            borderWidth: 3,
            hoverOffset: 8
          }]
        };

        const defaultTotalTracked = stats.focus + stats.meetings + stats.breaks + stats.other;
        focusTime = stats.focus;
        efficiencyRate = defaultTotalTracked > 0 ? Math.round((stats.focus / defaultTotalTracked) * 100) : 0;
      } else {
        data = {
          labels: categoryEntries.map(([name]) => name),
          datasets: [{
            label: 'Time Distribution',
            data: categoryEntries.map(([, minutes]) => minutes),
            backgroundColor: colors.slice(0, categoryEntries.length),
            borderColor: Array(categoryEntries.length).fill('rgb(255, 255, 255)'),
            borderWidth: 3,
            hoverOffset: 8
          }]
        };

        focusTime = categoryEntries.reduce((sum, [name, minutes]) => {
          if (name.includes('Coding') || name.includes('Study') || name.includes('Research') || name.includes('Design')) {
            return sum + minutes;
          }
          return sum;
        }, 0);

        efficiencyRate = totalTracked > 0 ? Math.round((focusTime / totalTracked) * 100) : 0;
      }
    } else {
      // Create chart data from activity categories
      data = {
        labels: activityEntries.map(([name]) => name),
        datasets: [{
          label: 'Activity Distribution',
          data: activityEntries.map(([, minutes]) => minutes),
          backgroundColor: colors.slice(0, activityEntries.length),
          borderColor: Array(activityEntries.length).fill('rgb(255, 255, 255)'),
          borderWidth: 3,
          hoverOffset: 8
        }]
      };

      // Calculate focus time from activity categories (activities with "Coding", "Study", etc.)
      focusTime = activityEntries.reduce((sum, [name, minutes]) => {
        if (name.includes('Coding') || name.includes('Study') || name.includes('Research') || name.includes('Design') ||
            name.includes('Development') || name.includes('Programming')) {
          return sum + minutes;
        }
        return sum;
      }, 0);

      // Calculate efficiency percentage
      efficiencyRate = totalTracked > 0 ? Math.round((focusTime / totalTracked) * 100) : 0;
    }

    return {
      chartData: data,
      displayFocusTime: focusTime,
      efficiency: efficiencyRate
    };
  }, [activityEntries, totalTracked, dailyStats, colors]);

  // Memoize currentTotalTracked calculation
  const currentTotalTracked = useMemo(() => {
    return activityEntries.length > 0 ? totalTracked :
      (dailyStats?.customCategories ? Object.values(dailyStats.customCategories).reduce((sum, val) => sum + val, 0) :
       (dailyStats?.totalMinutes ? dailyStats.totalMinutes.focus + dailyStats.totalMinutes.meetings + dailyStats.totalMinutes.breaks + dailyStats.totalMinutes.other : 0));
  }, [activityEntries.length, totalTracked, dailyStats]);

  // NOW we can do conditional returns after all hooks are called
  if (loading) {
    return (
      <div className="h-10vh flex flex-col space-y-6">
        <div className="flex-1 flex gap-6 items-center">
          <div className="flex-1 space-y-3">
            <div className="text-center p-8">
              <div className="text-muted-foreground">Loading activity data...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-10vh flex flex-col space-y-6">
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
    <div className="h-10vh flex flex-col space-y-6">
      {/* Main Content - Chart on Right, Legend on Left */}
      <div className="flex-1 flex gap-6 items-center">
        {/* Legend - Left Side */}
        <div className="flex-1 space-y-3">
          {chartData.labels.map((label: string, index: number) => {
            const value = chartData.datasets[0].data[index] as number;
            const hours = formatHours(value);
            const percentage = currentTotalTracked > 0 ? Math.round((value / currentTotalTracked) * 100) : 0;
            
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
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-blue-50/80 rounded-xl">
                <div className="text-lg font-bold text-blue-700">{formatDuration(currentTotalTracked)}</div>
                <div className="text-blue-600 text-xs font-medium">Total Tracked</div>
              </div>
              <div className="text-center p-3 bg-emerald-50/80 rounded-xl">
                <div className="text-lg font-bold text-emerald-700">{efficiency}%</div>
                <div className="text-emerald-600 text-xs font-medium">Focus Rate</div>
              </div>
            </div>
          </div>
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
                      const percentage = currentTotalTracked > 0 ? ((value / currentTotalTracked) * 100).toFixed(0) : '0';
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
              <div className="text-xl font-bold text-gray-900">{formatHours(displayFocusTime)}h</div>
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
