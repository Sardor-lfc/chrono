"use client";

import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useWeeklyData } from '../hooks/useWeeklyData';
import { CHART_TITLES, MESSAGES, COLORS, CHART_CONFIG } from '../constants';
import { getBarChartOptions } from './chartConfigs';
import { useTheme } from '@/contexts/ThemeContext';

// bar chart that shows work vs free time for each day of the week
const WeeklyProgressChart = React.memo(function WeeklyProgressChart() {
  const { weeklyData, loading, error } = useWeeklyData();
  const { themeColors } = useTheme();

  // setup the data for Chart.js
  const weeklyProgressData = useMemo(
    () => ({
      labels: weeklyData.labels,
      datasets: [
        {
          label: 'Work Time (hrs)',
          data: weeklyData.workTime,
          backgroundColor: COLORS.BLUE.bg,
          borderColor: COLORS.BLUE.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          borderRadius: CHART_CONFIG.BORDER_RADIUS,
        },
        {
          label: 'Free Time (hrs)',
          data: weeklyData.freeTime,
          backgroundColor: COLORS.GREEN.bg,
          borderColor: COLORS.GREEN.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          borderRadius: CHART_CONFIG.BORDER_RADIUS,
        },
      ],
    }),
    [weeklyData.labels, weeklyData.workTime, weeklyData.freeTime]
  );

  const chartOptions = useMemo(() => getBarChartOptions(), []);

  if (loading) {
    return (
      <ChartCard title={CHART_TITLES.WEEKLY_PROGRESS}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: themeColors.secondary }}>{MESSAGES.LOADING_WEEKLY}</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title={CHART_TITLES.WEEKLY_PROGRESS}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: '#EF4444' }}>{MESSAGES.ERROR_PREFIX}{error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={CHART_TITLES.WEEKLY_PROGRESS}>
      <Bar data={weeklyProgressData} options={chartOptions} />
    </ChartCard>
  );
});

export default WeeklyProgressChart; 