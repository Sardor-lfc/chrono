

'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTheme } from '@/contexts/ThemeContext';

interface ProjectFiltersProps {
  // Current filter states
  statusFilter: string;
  clientFilter: string;
  
  // Available filter options
  clients: string[];
  
  // Callbacks to update filters
  onStatusChange: (status: string) => void;
  onClientChange: (client: string) => void;
  
  // Results information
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
  totalCount
}) => {
  const { themeColors } = useTheme();

  return (
    <div className="flex items-center justify-between mb-6 p-4 rounded-lg border" style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '40' }}>
      {/* Status Filter Buttons - Left Side */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium mr-2" style={{ color: themeColors.primary }}>Status:</span>
        <div className="flex rounded-lg p-1" style={{ backgroundColor: themeColors.secondary + '20' }}>
          {/* All Projects Button */}
          <Button
            variant={statusFilter === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('all')}
            className="px-4 py-2 text-sm font-medium rounded-md transition-colors"
            style={
              statusFilter === 'all'
                ? { backgroundColor: themeColors.background, color: themeColors.primary }
                : { color: themeColors.secondary }
            }
          >
            All Projects
          </Button>

          {/* In Progress Button */}
          <Button
            variant={statusFilter === 'in-progress' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('in-progress')}
            className="px-4 py-2 text-sm font-medium rounded-md transition-colors"
            style={
              statusFilter === 'in-progress'
                ? { backgroundColor: themeColors.accent, color: '#FFFFFF' }
                : { color: themeColors.secondary }
            }
          >
            In Progress
          </Button>

          {/* Completed Button */}
          <Button
            variant={statusFilter === 'completed' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('completed')}
            className="px-4 py-2 text-sm font-medium rounded-md transition-colors"
            style={
              statusFilter === 'completed'
                ? { backgroundColor: themeColors.primary, color: '#FFFFFF' }
                : { color: themeColors.secondary }
            }
          >
            Completed
          </Button>
        </div>
      </div>

      {/* Client Filter and Results Counter - Right Side */}
      <div className="flex items-center gap-4">
        {/* Client Dropdown Filter */}
        <div className="flex items-center gap-2">
          <Label htmlFor="clientFilter" className="text-sm font-medium" style={{ color: themeColors.primary }}>
            Client:
          </Label>
          <Select value={clientFilter} onValueChange={onClientChange}>
            <SelectTrigger className="w-[150px]" style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}>
              <SelectValue placeholder="All clients" />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: themeColors.background }}>
              <SelectItem value="all" style={{ color: themeColors.primary }}>All Clients</SelectItem>
              {clients.map((client) => (
                <SelectItem key={client} value={client} style={{ color: themeColors.primary }}>
                  {client}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results Counter */}
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: themeColors.secondary }}>
            {filteredCount} of {totalCount} projects
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectFilters; 