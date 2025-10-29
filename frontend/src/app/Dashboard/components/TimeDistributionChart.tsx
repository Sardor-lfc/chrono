"use client";

import React from 'react';
import PieChart from '@/components/charts/PieChart';
import ChartCard from './ChartCard';

import { DailyStats } from '../types';

interface TimeDistributionChartProps {
  dailyStats: DailyStats;
}

const TimeDistributionChart = React.memo<TimeDistributionChartProps>(function TimeDistributionChart({ dailyStats }) {
  return (
    <ChartCard title="Time Distribution">
      <PieChart dailyStats={dailyStats} />
    </ChartCard>
  );
})

export default TimeDistributionChart 