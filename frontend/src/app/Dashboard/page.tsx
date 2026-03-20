"use client";

import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Filler } from 'chart.js';
import { useSession } from 'next-auth/react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { DashboardHeader, KeyMetrics, ChartsGrid, QuickActions } from './components';
import { PeriodType } from './types';
import { calculateEfficiencyRate } from './helpers';
import { useDashboardData } from './hooks/useDashboardData';
import { useTheme } from '@/contexts/ThemeContext';
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Filler);

function DashboardSkeleton() {
  const { themeColors } = useTheme();
  return (
    <div className="animate-pulse space-y-4 md:space-y-6">
      <div className="h-8 rounded w-1/3 sm:w-1/4" style={{ backgroundColor: themeColors.border }} />
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-20 md:h-24 rounded-lg" style={{ backgroundColor: themeColors.border }} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-48 md:h-64 rounded-lg" style={{ backgroundColor: themeColors.border }} />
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
    <div className="p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <DashboardHeader selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />

        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded text-white transition-colors"
              style={{ backgroundColor: themeColors.primary }}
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
