"use client";

import React from 'react';
import { getQuickActionColorClasses } from '../helpers';
import { useTheme } from '@/contexts/ThemeContext';

interface QuickActionItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'blue' | 'emerald' | 'violet';
  onClick?: () => void;
}

// individual quick action button - reusable component
export default function QuickActionItem({ title, description, icon, color, onClick }: QuickActionItemProps) {
  const colorClasses = getQuickActionColorClasses(color);
  const { themeColors } = useTheme();

  return (
    <button
      className="flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-xl transition-all duration-200 w-full active:scale-[0.98]"
      onClick={onClick}
      style={{
        backgroundColor: `${themeColors.accent}10`,
        border: `1px solid ${themeColors.accent}30`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = `${themeColors.accent}20`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = `${themeColors.accent}10`;
      }}
    >
      <div
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: themeColors.primary }}
      >
        <div className="w-4 h-4 sm:w-5 sm:h-5 text-white">{icon}</div>
      </div>
      <div className="text-left min-w-0">
        <p className="text-sm sm:text-base font-medium truncate" style={{ color: themeColors.primary }}>
          {title}
        </p>
        <p className="text-xs sm:text-sm truncate" style={{ color: themeColors.secondary }}>
          {description}
        </p>
      </div>
    </button>
  );
}
