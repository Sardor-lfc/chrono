"use client";

import React from 'react';

interface MetricsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'blue' | 'emerald' | 'amber' | 'violet';
}

export default function MetricsCard({ title, value, icon, color }: MetricsCardProps) {
  const colorClasses = {
    blue: {
      text: 'text-blue-600',
      bg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    emerald: {
      text: 'text-emerald-600',
      bg: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
    amber: {
      text: 'text-amber-600',
      bg: 'bg-amber-100',
      iconColor: 'text-amber-600'
    },
    violet: {
      text: 'text-violet-600',
      bg: 'bg-violet-100',
      iconColor: 'text-violet-600'
    }
  };

  const classes = colorClasses[color];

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