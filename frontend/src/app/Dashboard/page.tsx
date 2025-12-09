"use client";

import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement } from 'chart.js';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { DashboardHeader, KeyMetrics, ChartsGrid, QuickActions, WeeklySummarySection } from './components';
import { DailyStats, PeriodType } from './types';
import { calculateEfficiencyRate } from './helpers';
import { SAMPLE_DAILY_STATS } from './constants';
import { useTheme } from '@/contexts/ThemeContext';

// need to register these chart components before using them
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement);

// main dashboard page - shows all the productivity stats and charts
export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>('today');
  const { themeColors } = useTheme();

  // TODO: replace this with real API data later
  const [dailyStats] = useState<DailyStats>(SAMPLE_DAILY_STATS);

  // grab the values we need for the metric cards
  const totalFocusToday = dailyStats.totalMinutes.focus;
  const totalWorkToday = dailyStats.totalMinutes.work;
  const efficiencyRate = calculateEfficiencyRate(totalFocusToday, totalWorkToday);

  return (
    <ProtectedRoute>
      <div className="p-6" style={{ backgroundColor: themeColors.background }}>
        <div className="max-w-7xl mx-auto space-y-6">
          <DashboardHeader selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />

          <KeyMetrics
            totalFocusToday={totalFocusToday}
            totalWorkToday={totalWorkToday}
            efficiencyRate={efficiencyRate}
          />

          <ChartsGrid dailyStats={dailyStats} />

          <WeeklySummarySection themeColors={themeColors} />

          <QuickActions />
        </div>
      </div>
    </ProtectedRoute>
  );
} 