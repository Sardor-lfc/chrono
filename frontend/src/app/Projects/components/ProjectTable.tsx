'use client';

import React from 'react';
import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, CheckCircle, Clock } from 'lucide-react';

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
  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="text-gray-500">No projects found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Table Header */}
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
        <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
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
      <div className="divide-y divide-gray-200">
        {projects.map((project) => (
          <div key={project.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Project Name */}
              <div className="col-span-2">
                <div className="font-medium text-gray-900">{project.name}</div>
                <div className="text-sm text-gray-500">{formatCurrency(project.budgetUsed || 0)} used</div>
              </div>
              
              {/* Status Badge */}
              <div className="col-span-1">
                <Badge 
                  className={`text-xs cursor-pointer transition-colors ${
                    project.status === 'completed' 
                      ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                      : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                  }`}
                  onClick={() => onStatusToggle(project)}
                  title={`Click to mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                >
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </Badge>
              </div>
              
              {/* Team */}
              <div className="col-span-1">
                <span className="text-sm text-gray-900">{project.team}</span>
              </div>
              
              {/* Client */}
              <div className="col-span-1">
                <span className="text-sm text-gray-900">{project.client}</span>
              </div>
              
              {/* Time Spent */}
              <div className="col-span-1">
                <div className="text-sm text-gray-900 font-medium">{project.timeSpent || 0}h</div>
                <div className="text-xs text-gray-500">of {project.budgetHours}h</div>
              </div>
              
              {/* Budget Used */}
              <div className="col-span-1">
                <div className="text-sm text-gray-900 font-medium">
                  {formatCurrency(project.budgetUsed || 0)}
                </div>
              </div>
              
              {/* Hourly Rate */}
              <div className="col-span-1">
                <span className="text-sm text-gray-900">{formatCurrency(project.hourlyRate)}/h</span>
              </div>
              
              {/* Tasks */}
              <div className="col-span-2">
                {project.tasks && project.tasks.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {project.tasks.slice(0, 3).map((task) => (
                      <Badge key={task} variant="outline" className="text-xs">
                        {task}
                      </Badge>
                    ))}
                    {project.tasks.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tasks.length - 3}
                      </Badge>
                    )}
                  </div>
                ) : (
                  <span className="text-sm text-gray-400">No tasks</span>
                )}
              </div>
              
              {/* Last Activity */}
              <div className="col-span-1">
                <span className="text-sm text-gray-600">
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
                    className={`h-8 w-8 p-0 ${
                      project.status === 'completed' 
                        ? 'text-green-600 hover:text-green-700 hover:bg-green-50' 
                        : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                    title={`Mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                  >
                    {project.status === 'completed' ? <Clock className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditProject(project)}
                    className="h-8 w-8 p-0"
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