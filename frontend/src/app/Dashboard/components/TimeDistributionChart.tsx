"use client";

import React from 'react';
import PieChart from '@/components/charts/PieChart';
import ChartCard from './ChartCard';

import { DailyStats } from '../types';

interface TimeDistributionChartProps {
  dailyStats: DailyStats;
}

export default function TimeDistributionChart({ dailyStats }: TimeDistributionChartProps) {
  return (
    <ChartCard title="Time Distribution">
      <PieChart dailyStats={dailyStats} />
    </ChartCard>
  );
} 