"use client";

import React from 'react';
import PieChart from '@/components/charts/PieChart';
import ChartCard from './ChartCard';
import { DailyStats } from '../types';
import { CHART_TITLES } from '../constants';

interface TimeDistributionChartProps {
  dailyStats: DailyStats;
}

// pie chart that shows where your time went (work, focus, breaks, etc)
const TimeDistributionChart = React.memo<TimeDistributionChartProps>(function TimeDistributionChart({ dailyStats }) {
  return (
    <ChartCard title={CHART_TITLES.TIME_DISTRIBUTION}>
      <PieChart dailyStats={dailyStats} />
    </ChartCard>
  );
});

export default TimeDistributionChart; 