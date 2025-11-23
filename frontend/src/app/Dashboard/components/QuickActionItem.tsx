"use client";

import React from 'react';
import { getQuickActionColorClasses } from '../helpers';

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

  return (
    <button
      className={`flex items-center gap-3 p-4 ${colorClasses} rounded-xl transition-colors duration-200`}
      onClick={onClick}
    >
      <div className={`w-10 h-10 bg-${color}-500 rounded-xl flex items-center justify-center`}>
        <div className="w-5 h-5 text-white">{icon}</div>
      </div>
      <div className="text-left">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </button>
  );
}
