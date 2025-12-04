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
      className="flex items-center gap-3 p-4 rounded-xl transition-all duration-200"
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
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ backgroundColor: themeColors.primary }}
      >
        <div className="w-5 h-5 text-white">{icon}</div>
      </div>
      <div className="text-left">
        <p className="font-medium" style={{ color: themeColors.primary }}>
          {title}
        </p>
        <p className="text-sm" style={{ color: themeColors.secondary }}>
          {description}
        </p>
      </div>
    </button>
  );
}
