"use client";

import React from 'react';
import { CHART_CONFIG } from '../constants';
import { useTheme } from '@/contexts/ThemeContext';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

// wraps charts in a card with title - keeps everything looking consistent
export default function ChartCard({ title, children }: ChartCardProps) {
  const { themeColors } = useTheme();

  return (
    <div
      className="rounded-xl shadow-sm p-6"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <h3 className="text-lg font-semibold mb-4" style={{ color: themeColors.primary }}>
        {title}
      </h3>
      <div className={CHART_CONFIG.CHART_HEIGHT}>
        {children}
      </div>
    </div>
  );
} 