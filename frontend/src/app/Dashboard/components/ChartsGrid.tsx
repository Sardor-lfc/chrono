"use client";

import React from 'react';
import TimeDistributionChart from './TimeDistributionChart';
import WeeklyProgressChart from './WeeklyProgressChart';
import ClientDistributionChart from './ClientDistributionChart';
import ProductivityTrendsChart from './ProductivityTrendsChart';
import { DailyStats } from '../types';

interface ChartsGridProps {
  dailyStats: DailyStats;
}

// grid container for all the charts - 2 columns on large screens
const ChartsGrid = React.memo<ChartsGridProps>(function ChartsGrid({ dailyStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
      <TimeDistributionChart dailyStats={dailyStats} />
      <WeeklyProgressChart />
      <ClientDistributionChart dailyStats={dailyStats} />
      <ProductivityTrendsChart />
    </div>
  );
});

export default ChartsGrid; 