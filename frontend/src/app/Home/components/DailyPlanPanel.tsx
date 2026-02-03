"use client";

import React from 'react';
import { X, RefreshCw, Check, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import DailyPlanBlockCard from './DailyPlanBlock';
import type { DailyPlan } from '@/lib/api/dailyPlan/dailyPlanApi';

interface DailyPlanPanelProps {
  isOpen: boolean;
  plan: DailyPlan | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
  onGenerate: () => void;
  onAccept: () => void;
  onRemoveBlock: (index: number) => void;
}

export default function DailyPlanPanel({
  isOpen,
  plan,
  loading,
  error,
  onClose,
  onGenerate,
  onAccept,
  onRemoveBlock
}: DailyPlanPanelProps) {
  const { themeColors } = useTheme();

  if (!isOpen) return null;

  return (
    <>
      {/* backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* panel */}
      <div
        className="fixed right-0 top-0 h-full w-full max-w-md z-50 shadow-xl flex flex-col"
        style={{
          backgroundColor: themeColors.background,
          borderLeft: `1px solid ${themeColors.secondary}30`
        }}
      >
        {/* header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: themeColors.secondary + '30' }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" style={{ color: themeColors.accent }} />
            <h2 className="text-lg font-semibold" style={{ color: themeColors.primary }}>
              Daily Plan
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" style={{ color: themeColors.secondary }} />
          </button>
        </div>

        {/* content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div
                className="h-8 w-8 border-2 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: themeColors.accent, borderTopColor: 'transparent' }}
              />
              <p className="text-sm" style={{ color: themeColors.secondary }}>
                Generating your daily plan...
              </p>
            </div>
          )}

          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <p className="text-sm text-red-500">{error}</p>
              <Button variant="outline" size="sm" onClick={onGenerate}>
                Try Again
              </Button>
            </div>
          )}

          {!loading && !error && !plan && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <Sparkles className="h-10 w-10" style={{ color: themeColors.secondary + '60' }} />
              <p className="text-sm text-center" style={{ color: themeColors.secondary }}>
                AI will look at your open tasks and project budgets to create an optimized schedule for today.
              </p>
              <Button
                onClick={onGenerate}
                className="flex items-center gap-2"
                style={{ backgroundColor: themeColors.accent, color: '#fff' }}
              >
                <Sparkles className="h-4 w-4" />
                Generate Plan
              </Button>
            </div>
          )}

          {!loading && plan && (
            <>
              {/* summary */}
              <div
                className="rounded-lg p-3 mb-4"
                style={{ backgroundColor: themeColors.accent + '10' }}
              >
                <p className="text-sm" style={{ color: themeColors.primary }}>
                  {plan.summary}
                </p>
                <div
                  className="flex items-center gap-1 mt-2 text-xs"
                  style={{ color: themeColors.secondary }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {plan.totalPlannedHours}h planned
                </div>
              </div>

              {/* blocks */}
              <div className="space-y-2">
                {plan.blocks.map((block, i) => (
                  <DailyPlanBlockCard
                    key={`${block.startTime}-${i}`}
                    taskName={block.taskName}
                    project={block.project}
                    startTime={block.startTime}
                    endTime={block.endTime}
                    estimatedHours={block.estimatedHours}
                    priority={block.priority}
                    reason={block.reason}
                    onRemove={() => onRemoveBlock(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* footer actions */}
        {!loading && plan && (
          <div
            className="px-5 py-3 border-t flex items-center gap-2"
            style={{ borderColor: themeColors.secondary + '30' }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={onGenerate}
              className="flex items-center gap-1.5"
              style={{ borderColor: themeColors.secondary + '40', color: themeColors.primary }}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Regenerate
            </Button>
            <Button
              size="sm"
              onClick={onAccept}
              className="flex-1 flex items-center justify-center gap-1.5"
              style={{ backgroundColor: themeColors.accent, color: '#fff' }}
            >
              <Check className="h-3.5 w-3.5" />
              Accept Plan
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
