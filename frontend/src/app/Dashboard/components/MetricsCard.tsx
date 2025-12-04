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
      className="rounded-xl shadow-sm p-6"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium" style={{ color: themeColors.secondary }}>
            {title}
          </p>
          <p className="text-2xl font-bold" style={{ color: themeColors.primary }}>
            {value}
          </p>
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: `${themeColors.accent}20`
          }}
        >
          <div className="w-6 h-6" style={{ color: themeColors.accent }}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
} 