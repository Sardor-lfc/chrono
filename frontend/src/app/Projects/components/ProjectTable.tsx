'use client';

import React from 'react';
import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, CheckCircle, Clock, ListTodo } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';

interface ProjectTableProps {
  projects: ProjectEntry[];
  onStatusToggle: (project: ProjectEntry) => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (id: number) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
}

// Table headers config - makes it easy to add or change columns
const TABLE_COLUMNS = [
  { key: 'project', label: 'Project', span: 2 },
  { key: 'status', label: 'Status', span: 1 },
  { key: 'team', label: 'Team', span: 1 },
  { key: 'client', label: 'Client', span: 1 },
  { key: 'time', label: 'Time', span: 1 },
  { key: 'budget', label: 'Budget', span: 1 },
  { key: 'rate', label: 'Rate', span: 1 },
  { key: 'tasks', label: 'Tasks', span: 2 },
  { key: 'lastActivity', label: 'Last Activity', span: 1 },
  { key: 'actions', label: 'Actions', span: 1 },
];

// Shown when there are no projects to display
const EmptyState: React.FC<{ color: string }> = ({ color }) => (
  <div className="text-center py-12">
    <div className="mb-4" style={{ color: color + '60' }}>
      <svg
        className="mx-auto h-12 w-12"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    </div>
    <p style={{ color }}>No projects found</p>
  </div>
);

// Shows up to 3 task badges, plus a "+X" badge if there are more
const TaskBadges: React.FC<{
  tasks: string[];
  themeColors: { secondary: string };
}> = ({ tasks, themeColors }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <span className="text-sm" style={{ color: themeColors.secondary + '80' }}>
        No tasks
      </span>
    );
  }

  const visibleTasks = tasks.slice(0, 3);
  const remainingCount = tasks.length - 3;

  return (
    <div className="flex flex-wrap gap-1">
      {visibleTasks.map((task) => (
        <Badge
          key={task}
          variant="outline"
          className="text-xs"
          style={{
            borderColor: themeColors.secondary + '60',
            color: themeColors.secondary,
          }}
        >
          {task}
        </Badge>
      ))}
      {remainingCount > 0 && (
        <Badge
          variant="outline"
          className="text-xs"
          style={{
            borderColor: themeColors.secondary + '60',
            color: themeColors.secondary,
          }}
        >
          +{remainingCount}
        </Badge>
      )}
    </div>
  );
};

// Main table component for displaying projects
const ProjectTable: React.FC<ProjectTableProps> = ({
  projects,
  onStatusToggle,
  onEditProject,
  onDeleteProject,
  formatCurrency,
  formatDate,
}) => {
  const { themeColors } = useTheme();
  const router = useRouter();

  if (projects.length === 0) {
    return <EmptyState color={themeColors.secondary} />;
  }

  // Style for status badge based on project status
  const getStatusBadgeStyle = (status: string) => {
    const isCompleted = status === 'completed';
    return {
      backgroundColor: (isCompleted ? themeColors.primary : themeColors.accent) + '20',
      color: isCompleted ? themeColors.primary : themeColors.accent,
    };
  };

  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.secondary + '40',
      }}
    >
      {/* Table header row */}
      <div
        className="px-6 py-3 border-b"
        style={{
          backgroundColor: themeColors.secondary + '10',
          borderColor: themeColors.secondary + '40',
        }}
      >
        <div
          className="grid grid-cols-12 gap-4 text-sm font-medium"
          style={{ color: themeColors.primary }}
        >
          {TABLE_COLUMNS.map((col) => (
            <div key={col.key} className={`col-span-${col.span}`}>
              {col.label}
            </div>
          ))}
        </div>
      </div>

      {/* Project rows */}
      <div className="divide-y" style={{ borderColor: themeColors.secondary + '30' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            className="px-6 py-4 transition-colors"
            style={{ backgroundColor: themeColors.background }}
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Project name and budget used */}
              <div className="col-span-2">
                <div className="font-medium" style={{ color: themeColors.primary }}>
                  {project.name}
                </div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>
                  {formatCurrency(project.budgetUsed || 0)} used
                </div>
              </div>

              {/* Status badge - click to toggle */}
              <div className="col-span-1">
                <Badge
                  className="text-xs cursor-pointer transition-colors"
                  style={getStatusBadgeStyle(project.status || 'in-progress')}
                  onClick={() => onStatusToggle(project)}
                  title={`Click to mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                >
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </Badge>
              </div>

              {/* Team name */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>
                  {project.team}
                </span>
              </div>

              {/* Client name */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>
                  {project.client}
                </span>
              </div>

              {/* Time spent vs budget hours */}
              <div className="col-span-1">
                <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                  {project.timeSpent || 0}h
                </div>
                <div className="text-xs" style={{ color: themeColors.secondary }}>
                  of {project.budgetHours}h
                </div>
              </div>

              {/* Budget used amount */}
              <div className="col-span-1">
                <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                  {formatCurrency(project.budgetUsed || 0)}
                </div>
              </div>

              {/* Hourly rate */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.primary }}>
                  {formatCurrency(project.hourlyRate)}/h
                </span>
              </div>

              {/* Task badges */}
              <div className="col-span-2">
                <TaskBadges tasks={project.tasks || []} themeColors={themeColors} />
              </div>

              {/* Last activity date */}
              <div className="col-span-1">
                <span className="text-sm" style={{ color: themeColors.secondary }}>
                  {formatDate(project.lastActivity || '')}
                </span>
              </div>

              {/* Action buttons */}
              <div className="col-span-1">
                <div className="flex gap-1">
                  {/* Planning button - task breakdown */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/Projects/${project.id}/planning`)}
                    className="h-8 w-8 p-0"
                    style={{ color: themeColors.accent }}
                    title="Task Planning"
                  >
                    <ListTodo className="w-4 h-4" />
                  </Button>

                  {/* Toggle status button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onStatusToggle(project)}
                    className="h-8 w-8 p-0"
                    style={{
                      color: project.status === 'completed'
                        ? themeColors.primary
                        : themeColors.accent,
                    }}
                    title={`Mark as ${project.status === 'in-progress' ? 'completed' : 'in-progress'}`}
                  >
                    {project.status === 'completed' ? (
                      <Clock className="w-4 h-4" />
                    ) : (
                      <CheckCircle className="w-4 h-4" />
                    )}
                  </Button>

                  {/* Edit button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditProject(project)}
                    className="h-8 w-8 p-0"
                    style={{ color: themeColors.primary }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  {/* Delete button */}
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
