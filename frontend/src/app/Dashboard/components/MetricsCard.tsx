"use client";

import React from 'react';
import { getColorClasses } from '../helpers';
import { useTheme } from '@/contexts/ThemeContext';

interface MetricsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'blue' | 'emerald' | 'amber' | 'violet';
}

// displays a single metric with icon and colored background
export default function MetricsCard({ title, value, icon, color }: MetricsCardProps) {
  const classes = getColorClasses(color);
  const { themeColors } = useTheme();

  return (
    <div
      className="rounded-xl shadow-sm p-3 sm:p-4 md:p-6"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-medium truncate" style={{ color: themeColors.secondary }}>
            {title}
          </p>
          <p className="text-lg sm:text-xl md:text-2xl font-bold" style={{ color: themeColors.primary }}>
            {value}
          </p>
        </div>
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{
            backgroundColor: `${themeColors.accent}20`
          }}
        >
          <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" style={{ color: themeColors.accent }}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
} 