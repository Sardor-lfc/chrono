"use client";

import React from 'react';
import { PeriodType } from '../types';
import { PERIOD_TYPES, DASHBOARD_TEXT } from '../constants';
import { capitalizeFirstLetter } from '../helpers';

interface DashboardHeaderProps {
  selectedPeriod: PeriodType;
  onPeriodChange: (period: PeriodType) => void;
}

// header with the dashboard title and those period filter buttons
export default function DashboardHeader({ selectedPeriod, onPeriodChange }: DashboardHeaderProps) {
  const getPeriodButtonStyles = (period: PeriodType) => {
    const isSelected = selectedPeriod === period;
    return `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isSelected
        ? 'bg-blue-500 text-white shadow-sm'
        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
    }`;
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{DASHBOARD_TEXT.TITLE}</h1>
        <p className="text-gray-600 mt-1">{DASHBOARD_TEXT.SUBTITLE}</p>
      </div>

      <div className="flex bg-white rounded-xl shadow-sm border border-gray-200 p-1">
        {PERIOD_TYPES.map((period) => (
          <button
            key={period}
            onClick={() => onPeriodChange(period)}
            className={getPeriodButtonStyles(period)}
            aria-pressed={selectedPeriod === period}
          >
            {capitalizeFirstLetter(period)}
          </button>
        ))}
      </div>
    </div>
  );
} 