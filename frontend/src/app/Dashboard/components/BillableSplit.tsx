"use client";

import React from 'react';
import Link from 'next/link';
import { DollarSign, AlertTriangle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import type { BillableSummary } from '../hooks/useDashboardData';

export default function BillableSplit({ summary }: { summary: BillableSummary }) {
  const { themeColors } = useTheme();

  if (summary.totalHours === 0) return null;

  return (
    <div
      className="rounded-xl border p-4 space-y-3"
      style={{ borderColor: themeColors.secondary + '30', backgroundColor: themeColors.cardBg }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4" style={{ color: themeColors.primary }} />
          <span className="text-sm font-medium" style={{ color: themeColors.primary }}>
            Billable this week
          </span>
        </div>
        <span className="text-sm opacity-70">
          {summary.billableHours}h of {summary.totalHours}h
        </span>
      </div>

      <div className="flex h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: themeColors.secondary + '20' }}>
        <div
          className="h-2 transition-all"
          style={{ width: `${summary.billablePercent}%`, backgroundColor: themeColors.primary }}
        />
      </div>

      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
        <span>
          <strong style={{ color: themeColors.primary }}>{summary.billablePercent}%</strong>
          <span className="opacity-70"> billable</span>
        </span>
        <span className="opacity-70">{summary.internalHours}h internal</span>
        {summary.amount > 0 && (
          <span className="opacity-70">worth {summary.amount.toLocaleString()}</span>
        )}
      </div>

      {summary.untaggedCount > 0 && (
        <Link
          href="/WeeklyReview"
          className="flex items-center gap-1.5 text-xs text-amber-600 hover:underline"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          {summary.untaggedCount} {summary.untaggedCount === 1 ? 'entry has' : 'entries have'} no project or client
        </Link>
      )}
    </div>
  );
}
