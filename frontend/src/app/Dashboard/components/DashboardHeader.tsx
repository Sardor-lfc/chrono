"use client";

import React from 'react';
import { PeriodType } from '../types';
import { PERIOD_TYPES } from '../constants';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface DashboardHeaderProps {
  selectedPeriod: PeriodType;
  onPeriodChange: (period: PeriodType) => void;
}

// header with the dashboard title and those period filter buttons
export default function DashboardHeader({ selectedPeriod, onPeriodChange }: DashboardHeaderProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const getPeriodButtonStyles = (period: PeriodType) => {
    const isSelected = selectedPeriod === period;
    return `px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
      isSelected ? 'shadow-sm' : ''
    }`;
  };

  const getPeriodLabel = (period: PeriodType) => {
    const labels: Record<PeriodType, string> = {
      today: t.dashboard.periods.today,
      week: t.dashboard.periods.week,
      month: t.dashboard.periods.month,
    };
    return labels[period];
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
      <div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: themeColors.primary }}>
          {t.dashboard.header.title}
        </h1>
        <p className="text-sm sm:text-base mt-0.5 sm:mt-1" style={{ color: themeColors.secondary }}>
          {t.dashboard.header.subtitle}
        </p>
      </div>

      <div
        className="flex rounded-xl shadow-sm p-1"
        style={{
          backgroundColor: themeColors.background,
          border: `1px solid ${themeColors.secondary}40`
        }}
      >
        {PERIOD_TYPES.map((period) => {
          const isSelected = selectedPeriod === period;
          return (
            <button
              key={period}
              onClick={() => onPeriodChange(period)}
              className={getPeriodButtonStyles(period)}
              aria-pressed={isSelected}
              style={{
                backgroundColor: isSelected ? themeColors.primary : 'transparent',
                color: isSelected ? '#FFFFFF' : themeColors.secondary
              }}
            >
              {getPeriodLabel(period)}
            </button>
          );
        })}
      </div>
    </div>
  );
} 