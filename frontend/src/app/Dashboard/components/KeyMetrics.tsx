"use client";

import React from 'react';
import MetricsCard from './MetricsCard';
import { formatDuration } from '../helpers';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface KeyMetricsProps {
  totalFocusToday: number;
  totalWorkToday: number;
  efficiencyRate: number;
  weeklyFocusTotal?: number;
}

// icon components for the metric cards
const ClockIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LightningIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const ChartBarIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

// the 4 metric cards at the top of dashboard
export default function KeyMetrics({
  totalFocusToday,
  totalWorkToday,
  efficiencyRate,
  weeklyFocusTotal = 0,
}: KeyMetricsProps) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
      <MetricsCard
        title={t.dashboard.metrics.todayFocus}
        value={formatDuration(totalFocusToday)}
        color="blue"
        icon={<ClockIcon />}
      />

      <MetricsCard
        title={t.dashboard.metrics.totalWork}
        value={formatDuration(totalWorkToday)}
        color="emerald"
        icon={<CheckCircleIcon />}
      />

      <MetricsCard
        title={t.dashboard.metrics.efficiency}
        value={`${efficiencyRate}%`}
        color="amber"
        icon={<LightningIcon />}
      />

      <MetricsCard
        title={t.dashboard.metrics.weeklyFocus}
        value={`${weeklyFocusTotal.toFixed(1)}h`}
        color="violet"
        icon={<ChartBarIcon />}
      />
    </div>
  );
} 