

'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
  return (
    <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-lg border border-gray-200">
      {/* Status Filter Buttons - Left Side */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 mr-2">Status:</span>
        <div className="flex bg-gray-100 rounded-lg p-1">
          {/* All Projects Button */}
          <Button
            variant={statusFilter === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('all')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              statusFilter === 'all' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            All Projects
          </Button>
          
          {/* In Progress Button */}
          <Button
            variant={statusFilter === 'in-progress' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('in-progress')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              statusFilter === 'in-progress' 
                ? 'bg-blue-500 text-white shadow-sm' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            In Progress
          </Button>
          
          {/* Completed Button */}
          <Button
            variant={statusFilter === 'completed' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onStatusChange('completed')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              statusFilter === 'completed' 
                ? 'bg-green-500 text-white shadow-sm' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            Completed
          </Button>
        </div>
      </div>

      {/* Client Filter and Results Counter - Right Side */}
      <div className="flex items-center gap-4">
        {/* Client Dropdown Filter */}
        <div className="flex items-center gap-2">
          <Label htmlFor="clientFilter" className="text-sm font-medium text-gray-700">
            Client:
          </Label>
          <Select value={clientFilter} onValueChange={onClientChange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All clients" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Clients</SelectItem>
              {clients.map((client) => (
                <SelectItem key={client} value={client}>
                  {client}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Results Counter */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {filteredCount} of {totalCount} projects
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectFilters; 