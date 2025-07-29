"use client";

import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement } from 'chart.js';

import { DashboardHeader, KeyMetrics, ChartsGrid, QuickActions } from './components';
import { DailyStats, WeeklyData, PeriodType } from './types';
import { formatDuration, calculateEfficiencyRate, calculateWeeklyFocusTotal } from './utils';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement);

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>('today');
  
  // Sample data - in a real app, this would come from an API
  const [dailyStats, setDailyStats] = useState<DailyStats>({
    totalMinutes: {
      work: 480, // 8 hours
      focus: 240, // 4 hours
      meetings: 120, // 2 hours
      breaks: 60, // 1 hour
      other: 60, // 1 hour
    },
    clientStats: {
      'Acme Corp': 180,
      'TechStart Inc': 150,
      'Design Studio': 90,
      'Consulting': 60
    },
    projectStats: {
      'Website Redesign': 200,
      'Mobile App': 150,
      'API Development': 100,
      'Bug Fixes': 30
    },
    taskStats: {
      'Frontend Development': 180,
      'Backend Development': 120,
      'Testing': 90,
      'Documentation': 60,
      'Meetings': 30
    },
    categoryStats: {
      'Development': 300,
      'Design': 90,
      'Research': 60,
      'Admin': 30
    },
    customCategories: {
      'Coding': 240,
      'Meetings': 120,
      'Research': 60,
      'Breaks': 60
    }
  });

  const [weeklyData, setWeeklyData] = useState<WeeklyData>({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    focusTime: [4.2, 3.8, 5.1, 4.5, 3.9, 2.1, 1.5],
    totalTime: [8.5, 7.8, 8.9, 8.2, 7.5, 4.2, 3.0]
  });

  // Calculate metrics
  const totalFocusToday = dailyStats.totalMinutes.focus;
  const totalWorkToday = dailyStats.totalMinutes.work;
  const efficiencyRate = calculateEfficiencyRate(totalFocusToday, totalWorkToday);
  const weeklyFocusTotal = calculateWeeklyFocusTotal(weeklyData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with period selector */}
        <DashboardHeader 
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
        />

        {/* Key metrics cards */}
        <KeyMetrics
          totalFocusToday={totalFocusToday}
          totalWorkToday={totalWorkToday}
          efficiencyRate={efficiencyRate}
          weeklyFocusTotal={weeklyFocusTotal}
        />

        {/* Charts grid */}
        <ChartsGrid 
          dailyStats={dailyStats}
          weeklyData={weeklyData}
        />

        {/* Quick actions */}
        <QuickActions />
      </div>
    </div>
  );
} 