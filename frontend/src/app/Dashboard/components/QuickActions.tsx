"use client";

import React from 'react';
import QuickActionItem from './QuickActionItem';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

// icons for the quick action buttons
const PlusIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const ChartIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const SettingsIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// quick action buttons at bottom of dashboard for common tasks
export default function QuickActions() {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const actions = [
    {
      title: t.dashboard.quickActions.startTimer,
      description: t.dashboard.quickActions.startTimerDesc,
      color: 'blue' as const,
      icon: <PlusIcon />,
    },
    {
      title: t.dashboard.quickActions.viewReports,
      description: t.dashboard.quickActions.viewReportsDesc,
      color: 'emerald' as const,
      icon: <ChartIcon />,
    },
    {
      title: t.dashboard.quickActions.settings,
      description: t.dashboard.quickActions.settingsDesc,
      color: 'violet' as const,
      icon: <SettingsIcon />,
    },
  ];

  return (
    <div
      className="rounded-xl shadow-sm p-3 sm:p-4 md:p-6"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <h3 className="text-base sm:text-lg font-semibold mb-3 md:mb-4" style={{ color: themeColors.primary }}>
        {t.dashboard.quickActions.title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
        {actions.map((action) => (
          <QuickActionItem
            key={action.title}
            title={action.title}
            description={action.description}
            icon={action.icon}
            color={action.color}
          />
        ))}
      </div>
    </div>
  );
} 