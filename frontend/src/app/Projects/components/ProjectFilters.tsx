'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTheme } from '@/contexts/ThemeContext';

interface ProjectFiltersProps {
  statusFilter: string;
  clientFilter: string;
  clients: string[];
  onStatusChange: (status: string) => void;
  onClientChange: (client: string) => void;
  filteredCount: number;
  totalCount: number;
}

// Status filter options - used for the toggle buttons
const STATUS_OPTIONS = [
  { value: 'all', label: 'All Projects' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

// Filter bar component - lets users filter projects by status and client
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
      className="flex items-center justify-between mb-6 p-4 rounded-lg border"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '40',
      }}
    >
      {/* Left side - Status filter buttons */}
      <div className="flex items-center gap-2">
        <span
          className="text-sm font-medium mr-2"
          style={{ color: themeColors.primary }}
        >
          Status:
        </span>

        <div
          className="flex rounded-lg p-1"
          style={{ backgroundColor: themeColors.secondary + '20' }}
        >
          {STATUS_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant={statusFilter === option.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onStatusChange(option.value)}
              className="px-4 py-2 text-sm font-medium rounded-md transition-colors"
              style={getButtonStyle(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Right side - Client dropdown and count */}
      <div className="flex items-center gap-4">
        {/* Client filter dropdown */}
        <div className="flex items-center gap-2">
          <Label
            htmlFor="clientFilter"
            className="text-sm font-medium"
            style={{ color: themeColors.primary }}
          >
            Client:
          </Label>
          <Select value={clientFilter} onValueChange={onClientChange}>
            <SelectTrigger
              className="w-[150px]"
              style={{
                borderColor: themeColors.secondary + '60',
                color: themeColors.primary,
              }}
            >
              <SelectValue placeholder="All clients" />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: themeColors.background }}>
              <SelectItem value="all" style={{ color: themeColors.primary }}>
                All Clients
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

        {/* Shows how many projects match the filters */}
        <span className="text-sm" style={{ color: themeColors.secondary }}>
          {filteredCount} of {totalCount} projects
        </span>
      </div>
    </div>
  );
};

export default ProjectFilters;
