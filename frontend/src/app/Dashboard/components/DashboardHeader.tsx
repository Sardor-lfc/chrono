"use client";

import React from 'react';
import { PeriodType } from '../types';
import { PERIOD_TYPES, DASHBOARD_TEXT } from '../constants';
import { capitalizeFirstLetter } from '../helpers';
import { useTheme } from '@/contexts/ThemeContext';

interface DashboardHeaderProps {
  selectedPeriod: PeriodType;
  onPeriodChange: (period: PeriodType) => void;
}

// header with the dashboard title and those period filter buttons
export default function DashboardHeader({ selectedPeriod, onPeriodChange }: DashboardHeaderProps) {
  const { themeColors } = useTheme();

  const getPeriodButtonStyles = (period: PeriodType) => {
    const isSelected = selectedPeriod === period;
    return `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isSelected ? 'shadow-sm' : ''
    }`;
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: themeColors.primary }}>
          {DASHBOARD_TEXT.TITLE}
        </h1>
        <p className="mt-1" style={{ color: themeColors.secondary }}>
          {DASHBOARD_TEXT.SUBTITLE}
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
              {capitalizeFirstLetter(period)}
            </button>
          );
        })}
      </div>
    </div>
  );
} 