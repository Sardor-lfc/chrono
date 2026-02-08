'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface ProjectFiltersProps {
  statusFilter: string;
  clientFilter: string;
  clients: string[];
  onStatusChange: (status: string) => void;
  onClientChange: (client: string) => void;
  filteredCount: number;
  totalCount: number;
}

const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  statusFilter,
  clientFilter,
  clients,
  onStatusChange,
  onClientChange,
  filteredCount,
  totalCount,
}) => {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const STATUS_OPTIONS = [
    { value: 'all', label: t.projects.filters.allProjects },
    { value: 'in-progress', label: t.projects.filters.inProgress },
    { value: 'completed', label: t.projects.filters.completed },
  ];

  // Returns the right button style based on if it's selected
  const getButtonStyle = (value: string) => {
    const isSelected = statusFilter === value;

    if (!isSelected) {
      return { color: themeColors.secondary };
    }

    // Different colors for different statuses
    if (value === 'all') {
      return { backgroundColor: themeColors.background, color: themeColors.primary };
    }
    if (value === 'in-progress') {
      return { backgroundColor: themeColors.accent, color: '#FFFFFF' };
    }
    return { backgroundColor: themeColors.primary, color: '#FFFFFF' };
  };

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg border"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '40',
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="text-sm font-medium mr-1 sm:mr-2 hidden sm:inline"
          style={{ color: themeColors.primary }}
        >
          {t.projects.filters.status}
        </span>

        <div
          className="flex rounded-lg p-1 w-full sm:w-auto"
          style={{ backgroundColor: themeColors.secondary + '20' }}
        >
          {STATUS_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant={statusFilter === option.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onStatusChange(option.value)}
              className="flex-1 sm:flex-none px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-md transition-colors"
              style={getButtonStyle(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <Label
            htmlFor="clientFilter"
            className="text-sm font-medium whitespace-nowrap"
            style={{ color: themeColors.primary }}
          >
            {t.projects.filters.client}
          </Label>
          <Select value={clientFilter} onValueChange={onClientChange}>
            <SelectTrigger
              className="w-[130px] sm:w-[150px]"
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary,
              }}
            >
              <SelectValue placeholder={t.projects.filters.allClients} />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: themeColors.background }}>
              <SelectItem value="all" style={{ color: themeColors.primary }}>
                {t.projects.filters.allClients}
              </SelectItem>
              {clients.map((client) => (
                <SelectItem
                  key={client}
                  value={client}
                  style={{ color: themeColors.primary }}
                >
                  {client}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="text-xs sm:text-sm whitespace-nowrap" style={{ color: themeColors.secondary }}>
          {t.projects.filters.projectCount
            .replace('{filtered}', String(filteredCount))
            .replace('{total}', String(totalCount))}
        </span>
      </div>
    </div>
  );
};

export default ProjectFilters;
