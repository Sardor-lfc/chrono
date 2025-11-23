"use client";

import React from 'react';
import { getColorClasses } from '../helpers';

interface MetricsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'blue' | 'emerald' | 'amber' | 'violet';
}

// displays a single metric with icon and colored background
export default function MetricsCard({ title, value, icon, color }: MetricsCardProps) {
  const classes = getColorClasses(color);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className={`text-2xl font-bold ${classes.text}`}>{value}</p>
        </div>
        <div className={`w-12 h-12 ${classes.bg} rounded-xl flex items-center justify-center`}>
          <div className={`w-6 h-6 ${classes.iconColor}`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
} 