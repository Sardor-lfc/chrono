"use client";

import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useProductivityData } from '../hooks/useProductivityData';
import { CHART_TITLES, MESSAGES, COLORS, CHART_CONFIG } from '../constants';
import { getLineChartOptions } from './chartConfigs';
import { useTheme } from '@/contexts/ThemeContext';

// line chart showing focus vs unfocused hours over the last 4 weeks
const ProductivityTrendsChart = React.memo(function ProductivityTrendsChart() {
  const { productivityData, loading, error } = useProductivityData();
  const { themeColors } = useTheme();

  // prepare the chart data
  const chartData = useMemo(
    () => ({
      labels: productivityData.labels,
      datasets: [
        {
          label: 'Focus Hours',
          data: productivityData.focusHours,
          backgroundColor: COLORS.BLUE.bgLight,
          borderColor: COLORS.BLUE.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          fill: true,
          tension: CHART_CONFIG.TENSION,
        },
        {
          label: 'Unfocused Hours',
          data: productivityData.unfocusedHours,
          backgroundColor: COLORS.EMERALD.bgLight,
          borderColor: COLORS.EMERALD.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          fill: true,
          tension: CHART_CONFIG.TENSION,
        },
      ],
    }),
    [productivityData.labels, productivityData.focusHours, productivityData.unfocusedHours]
  );

  // get chart options and add custom point styling
  const chartOptions = useMemo(() => {
    const baseOptions = getLineChartOptions();
    return {
      ...baseOptions,
      elements: {
        point: {
          radius: CHART_CONFIG.POINT_RADIUS,
          hoverRadius: CHART_CONFIG.HOVER_POINT_RADIUS,
        },
      },
    };
  }, []);

  if (loading) {
    return (
      <ChartCard title={CHART_TITLES.PRODUCTIVITY_TRENDS}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: themeColors.secondary }}>{MESSAGES.LOADING_PRODUCTIVITY}</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title={CHART_TITLES.PRODUCTIVITY_TRENDS}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: '#EF4444' }}>{MESSAGES.ERROR_PREFIX}{error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={CHART_TITLES.PRODUCTIVITY_TRENDS}>
      <Line data={chartData} options={chartOptions} />
    </ChartCard>
  );
});

export default ProductivityTrendsChart; 