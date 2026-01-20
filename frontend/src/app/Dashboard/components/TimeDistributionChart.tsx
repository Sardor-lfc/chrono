"use client";

import React from 'react';
import PieChart from '@/components/charts/PieChart';
import ChartCard from './ChartCard';
import { DailyStats } from '../types';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface TimeDistributionChartProps {
  dailyStats: DailyStats;
}

// pie chart that shows where your time went (work, focus, breaks, etc)
const TimeDistributionChart = React.memo<TimeDistributionChartProps>(function TimeDistributionChart({ dailyStats }) {
  const { t } = useTranslation();

  return (
    <ChartCard title={t.dashboard.charts.timeDistribution}>
      <PieChart dailyStats={dailyStats} />
    </ChartCard>
  );
});

export default TimeDistributionChart; 