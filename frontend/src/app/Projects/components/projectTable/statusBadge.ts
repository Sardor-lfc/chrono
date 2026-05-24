import type { ThemeColors } from '@/contexts/ThemeContext';

export function getStatusBadgeStyle(status: string, themeColors: ThemeColors) {
  const isCompleted = status === 'completed';
  return {
    backgroundColor: (isCompleted ? themeColors.primary : themeColors.accent) + '20',
    color: isCompleted ? themeColors.primary : themeColors.accent,
  };
}
