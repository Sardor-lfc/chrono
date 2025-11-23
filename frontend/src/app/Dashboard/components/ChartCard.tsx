"use client";

import React from 'react';
import { CHART_CONFIG } from '../constants';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

// wraps charts in a card with title - keeps everything looking consistent
export default function ChartCard({ title, children }: ChartCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className={CHART_CONFIG.CHART_HEIGHT}>
        {children}
      </div>
    </div>
  );
} 