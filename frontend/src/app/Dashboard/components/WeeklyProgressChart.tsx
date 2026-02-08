"use client";

import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useWeeklyData } from '../hooks/useWeeklyData';
import { COLORS, CHART_CONFIG } from '../constants';
import { getBarChartOptions } from './chartConfigs';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

// bar chart that shows work vs free time for each day of the week
const WeeklyProgressChart = React.memo(function WeeklyProgressChart() {
  const { weeklyData, loading, error } = useWeeklyData();
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  // setup the data for Chart.js
  const weeklyProgressData = useMemo(
    () => ({
      labels: weeklyData.labels,
      datasets: [
        {
          label: t.dashboard.chartLabels.workTime,
          data: weeklyData.workTime,
          backgroundColor: COLORS.BLUE.bg,
          borderColor: COLORS.BLUE.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          borderRadius: CHART_CONFIG.BORDER_RADIUS,
        },
        {
          label: t.dashboard.chartLabels.freeTime,
          data: weeklyData.freeTime,
          backgroundColor: COLORS.GREEN.bg,
          borderColor: COLORS.GREEN.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          borderRadius: CHART_CONFIG.BORDER_RADIUS,
        },
      ],
    }),
    [weeklyData.labels, weeklyData.workTime, weeklyData.freeTime, t]
  );

  const chartOptions = useMemo(() => getBarChartOptions(), []);

  if (loading) {
    return (
      <ChartCard title={t.dashboard.charts.weeklyProgress}>
        <div className="flex items-center justify-center h-full">
          <div className="text-sm" style={{ color: themeColors.secondary }}>{t.dashboard.messages.loadingWeekly}</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title={t.dashboard.charts.weeklyProgress}>
        <div className="flex items-center justify-center h-full">
          <div className="text-sm" style={{ color: '#EF4444' }}>{t.dashboard.messages.errorPrefix}{error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={t.dashboard.charts.weeklyProgress}>
      <Bar data={weeklyProgressData} options={chartOptions} />
    </ChartCard>
  );
});

export default WeeklyProgressChart; 