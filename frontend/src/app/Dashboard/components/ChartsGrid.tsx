"use client";

import React from 'react';
import TimeDistributionChart from './TimeDistributionChart';
import WeeklyProgressChart from './WeeklyProgressChart';
import ClientDistributionChart from './ClientDistributionChart';
import ProductivityTrendsChart from './ProductivityTrendsChart';

import { DailyStats, WeeklyData } from '../types';

interface ChartsGridProps {
  dailyStats: DailyStats;
  weeklyData: WeeklyData;
}

export default function ChartsGrid({ dailyStats, weeklyData }: ChartsGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <TimeDistributionChart dailyStats={dailyStats} />
      <WeeklyProgressChart weeklyData={weeklyData} />
      <ClientDistributionChart dailyStats={dailyStats} />
      <ProductivityTrendsChart />
    </div>
  );
} 