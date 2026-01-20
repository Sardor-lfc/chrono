"use client";

import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement } from 'chart.js';
import { useSession } from 'next-auth/react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { DashboardHeader, KeyMetrics, ChartsGrid, QuickActions, WeeklySummarySection } from './components';
import { PeriodType } from './types';
import { calculateEfficiencyRate } from './helpers';
import { useDashboardData } from './hooks/useDashboardData';
import { useTheme } from '@/contexts/ThemeContext';
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext';

// register chart components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement);

// loading skeleton for the dashboard
function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 bg-gray-200 rounded w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>
  );
}

// dashboard content - uses translation hook
function DashboardContent() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>('today');
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const { dailyStats, weeklyFocusTotal, loading, error } = useDashboardData();

  const totalFocusToday = dailyStats.totalMinutes.focus;
  const totalWorkToday = dailyStats.totalMinutes.work;
  const efficiencyRate = calculateEfficiencyRate(totalFocusToday, totalWorkToday);

  return (
    <div className="p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-7xl mx-auto space-y-6">
        <DashboardHeader selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />

        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {t.dashboard.messages.retry}
            </button>
          </div>
        ) : (
          <>
            <KeyMetrics
              totalFocusToday={totalFocusToday}
              totalWorkToday={totalWorkToday}
              efficiencyRate={efficiencyRate}
              weeklyFocusTotal={weeklyFocusTotal}
            />

            <ChartsGrid dailyStats={dailyStats} />

            <WeeklySummarySection themeColors={themeColors} />

            <QuickActions />
          </>
        )}
      </div>
    </div>
  );
}

// main dashboard page - wraps content with translation provider
export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <DashboardContent />
      </TranslationProvider>
    </ProtectedRoute>
  );
}
