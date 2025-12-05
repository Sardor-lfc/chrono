'use client';

import React from 'react';
import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, CheckCircle, Clock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ProjectTableProps {
  projects: ProjectEntry[];
  onStatusToggle: (project: ProjectEntry) => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (id: number) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
}

const ProjectTable: React.FC<ProjectTableProps> = ({
  projects,
  onStatusToggle,
  onEditProject,
  onDeleteProject,
  formatCurrency,
  formatDate
}) => {
  const { themeColors } = useTheme();

  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mb-4" style={{ color: themeColors.secondary + '60' }}>
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 6 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p style={{ color: themeColors.secondary }}>No projects found</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border overflow-hidden" style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '40' }}>
      {/* Table Header */}
      <div className="px-6 py-3 border-b" style={{ backgroundColor: themeColors.secondary + '10', borderColor: themeColors.secondary + '40' }}>
        <div className="grid grid-cols-12 gap-4 text-sm font-medium" style={{ color: themeColors.primary }}>
          <div className="col-span-2">Project</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1">Team</div>
          <div className="col-span-1">Client</div>
          <div className="col-span-1">Time</div>
          <div className="col-span-1">Budget</div>
          <div className="col-span-1">Rate</div>
          <div className="col-span-2">Tasks</div>
          <div className="col-span-1">Last Activity</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
      
      {/* Project Rows */}
      <div className="divide-y" style={{ borderColor: themeColors.secondary + '30' }}>
        {projects.map((project) => (
          <div key={project.id} className="px-6 py-4 transition-colors" style={{ backgroundColor: themeColors.background }}>
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Project Name */}
              <div className="col-span-2">
                <div className="font-medium" style={{ color: themeColors.primary }}>{project.name}</div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>{formatCurrency(project.budgetUsed || 0)} used</div>
              </div>
              
              {/* Status Badge */}
              <div className="col-span-1">
                <Badge
                  className="text-xs cursor-pointer transition-colors"
                  style={
                    project.status === 'completed'
                      ? { backgroundColor: themeColors.primary + '20', color: themeColors.primary }
                      : { backgroundColor: themeColors.accent + '20', color: themeColors.accent }
                  }
                  onClick={() => onStatusToggle(project)}
                  title={`Click to mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                >
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </Badge>
              </div>

              {/* Team */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>{project.team}</span>
              </div>

              {/* Client */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>{project.client}</span>
              </div>

              {/* Time Spent */}
              <div className="col-span-1">
                <div className="text-sm font-medium" style={{ color: themeColors.primary }}>{project.timeSpent || 0}h</div>
                <div className="text-xs" style={{ color: themeColors.secondary }}>of {project.budgetHours}h</div>
              </div>

              {/* Budget Used */}
              <div className="col-span-1">
                <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                  {formatCurrency(project.budgetUsed || 0)}
                </div>
              </div>

              {/* Hourly Rate */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>{formatCurrency(project.hourlyRate)}/h</span>
              </div>
              
              {/* Tasks */}
              <div className="col-span-2">
                {project.tasks && project.tasks.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {project.tasks.slice(0, 3).map((task) => (
                      <Badge key={task} variant="outline" className="text-xs" style={{ borderColor: themeColors.secondary + '60', color: themeColors.secondary }}>
                        {task}
                      </Badge>
                    ))}
                    {project.tasks.length > 3 && (
                      <Badge variant="outline" className="text-xs" style={{ borderColor: themeColors.secondary + '60', color: themeColors.secondary }}>
                        +{project.tasks.length - 3}
                      </Badge>
                    )}
                  </div>
                ) : (
                  <span className="text-sm" style={{ color: themeColors.secondary + '80' }}>No tasks</span>
                )}
              </div>

              {/* Last Activity */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.secondary }}>
                  {formatDate(project.lastActivity || '')}
                </span>
              </div>
              
              {/* Actions */}
              <div className="col-span-1">
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onStatusToggle(project)}
                    className="h-8 w-8 p-0"
                    style={{
                      color: project.status === 'completed' ? themeColors.primary : themeColors.accent
                    }}
                    title={`Mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                  >
                    {project.status === 'completed' ? <Clock className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditProject(project)}
                    className="h-8 w-8 p-0"
                    style={{ color: themeColors.primary }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteProject(project.id!)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectTable; 