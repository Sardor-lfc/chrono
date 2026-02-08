"use client";

import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useProductivityData } from '../hooks/useProductivityData';
import { COLORS, CHART_CONFIG } from '../constants';
import { getLineChartOptions } from './chartConfigs';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

// line chart showing focus vs unfocused hours over the last 4 weeks
const ProductivityTrendsChart = React.memo(function ProductivityTrendsChart() {
  const { productivityData, loading, error } = useProductivityData();
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  // prepare the chart data
  const chartData = useMemo(
    () => ({
      labels: productivityData.labels,
      datasets: [
        {
          label: t.dashboard.chartLabels.focusHours,
          data: productivityData.focusHours,
          backgroundColor: COLORS.BLUE.bgLight,
          borderColor: COLORS.BLUE.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          fill: true,
          tension: CHART_CONFIG.TENSION,
        },
        {
          label: t.dashboard.chartLabels.unfocusedHours,
          data: productivityData.unfocusedHours,
          backgroundColor: COLORS.EMERALD.bgLight,
          borderColor: COLORS.EMERALD.primary,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          fill: true,
          tension: CHART_CONFIG.TENSION,
        },
      ],
    }),
    [productivityData.labels, productivityData.focusHours, productivityData.unfocusedHours, t]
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
      <ChartCard title={t.dashboard.charts.productivityTrends}>
        <div className="flex items-center justify-center h-full">
          <div style={{ color: themeColors.secondary }}>{t.dashboard.messages.loadingProductivity}</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title={t.dashboard.charts.productivityTrends}>
        <div className="flex items-center justify-center h-full">
          <div style={{ color: '#EF4444' }}>{t.dashboard.messages.errorPrefix}{error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={t.dashboard.charts.productivityTrends}>
      <Line data={chartData} options={chartOptions} />
    </ChartCard>
  );
});

export default ProductivityTrendsChart; 