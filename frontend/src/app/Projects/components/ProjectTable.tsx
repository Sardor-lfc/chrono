'use client';

import React from 'react';
import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, CheckCircle, Clock, ListTodo } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import type { ThemeColors } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface ProjectTableProps {
  projects: ProjectEntry[];
  onStatusToggle: (project: ProjectEntry) => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (id: number) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
}

const EmptyState: React.FC<{ color: string; text: string }> = ({ color, text }) => (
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
    <p style={{ color }}>{text}</p>
  </div>
);

const TaskBadges: React.FC<{
  tasks: string[];
  themeColors: ThemeColors;
  noTasksText: string;
}> = ({ tasks, themeColors, noTasksText }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <span className="text-sm" style={{ color: themeColors.secondary + '80' }}>
        {noTasksText}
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

const ProjectTable: React.FC<ProjectTableProps> = ({
  projects,
  onStatusToggle,
  onEditProject,
  onDeleteProject,
  formatCurrency,
  formatDate,
}) => {
  const { themeColors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const TABLE_COLUMNS = [
    { key: 'project', label: t.projects.table.project, span: 2 },
    { key: 'status', label: t.projects.table.status, span: 1 },
    { key: 'team', label: t.projects.table.team, span: 1 },
    { key: 'client', label: t.projects.table.client, span: 1 },
    { key: 'time', label: t.projects.table.time, span: 1 },
    { key: 'budget', label: t.projects.table.budget, span: 1 },
    { key: 'rate', label: t.projects.table.rate, span: 1 },
    { key: 'tasks', label: t.projects.table.tasks, span: 2 },
    { key: 'lastActivity', label: t.projects.table.lastActivity, span: 1 },
    { key: 'actions', label: t.projects.table.actions, span: 1 },
  ];

  if (projects.length === 0) {
    return <EmptyState color={themeColors.secondary} text={t.projects.table.noProjects} />;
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
      {/* Desktop table - hidden on mobile */}
      <div className="hidden lg:block">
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

        <div className="divide-y" style={{ borderColor: themeColors.secondary + '30' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="px-6 py-4 transition-colors"
              style={{ backgroundColor: themeColors.background }}
            >
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-2">
                  <div className="font-medium" style={{ color: themeColors.primary }}>
                    {project.name}
                  </div>
                  <div className="text-sm" style={{ color: themeColors.secondary }}>
                    {formatCurrency(project.budgetUsed || 0)} {t.projects.table.used}
                  </div>
                </div>

                <div className="col-span-1">
                  <Badge
                    className="text-xs cursor-pointer transition-colors"
                    style={getStatusBadgeStyle(project.status || 'in-progress')}
                    onClick={() => onStatusToggle(project)}
                    title={project.status === 'in-progress' ? t.projects.table.markAsCompleted : t.projects.table.markAsInProgress}
                  >
                    {project.status === 'in-progress' ? t.projects.filters.inProgress : t.projects.filters.completed}
                  </Badge>
                </div>

                <div className="col-span-1">
                  <span className="text-sm" style={{ color: themeColors.primary }}>
                    {project.team}
                  </span>
                </div>

                <div className="col-span-1">
                  <span className="text-sm" style={{ color: themeColors.primary }}>
                    {project.client}
                  </span>
                </div>

                <div className="col-span-1">
                  <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                    {project.timeSpent || 0}h
                  </div>
                  <div className="text-xs" style={{ color: themeColors.secondary }}>
                    {t.projects.table.of} {project.budgetHours}h
                  </div>
                </div>

                <div className="col-span-1">
                  <div className="text-sm font-medium" style={{ color: themeColors.primary }}>
                    {formatCurrency(project.budgetUsed || 0)}
                  </div>
                </div>

                <div className="col-span-1">
                  <span className="text-sm" style={{ color: themeColors.primary }}>
                    {formatCurrency(project.hourlyRate)}/h
                  </span>
                </div>

                <div className="col-span-2">
                  <TaskBadges tasks={project.tasks || []} themeColors={themeColors} noTasksText={t.projects.table.noTasks} />
                </div>

                <div className="col-span-1">
                  <span className="text-sm" style={{ color: themeColors.secondary }}>
                    {formatDate(project.lastActivity || '')}
                  </span>
                </div>

                <div className="col-span-1">
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push(`/Projects/${project.id}/planning`)}
                      className="h-8 w-8 p-0"
                      style={{ color: themeColors.accent }}
                      title={t.projects.table.taskPlanning}
                    >
                      <ListTodo className="w-4 h-4" />
                    </Button>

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
                      title={project.status === 'in-progress' ? t.projects.table.markAsCompleted : t.projects.table.markAsInProgress}
                    >
                      {project.status === 'completed' ? (
                        <Clock className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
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

      {/* Mobile card layout */}
      <div className="lg:hidden divide-y" style={{ borderColor: themeColors.secondary + '20' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-3 sm:p-4"
            style={{ backgroundColor: themeColors.background }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0 flex-1">
                <h3 className="font-medium truncate" style={{ color: themeColors.primary }}>
                  {project.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge
                    className="text-xs cursor-pointer transition-colors"
                    style={getStatusBadgeStyle(project.status || 'in-progress')}
                    onClick={() => onStatusToggle(project)}
                  >
                    {project.status === 'in-progress' ? t.projects.filters.inProgress : t.projects.filters.completed}
                  </Badge>
                  {project.client && (
                    <span className="text-xs" style={{ color: themeColors.secondary }}>
                      {project.client}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-0.5 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push(`/Projects/${project.id}/planning`)}
                  className="h-8 w-8 p-0"
                  style={{ color: themeColors.accent }}
                >
                  <ListTodo className="w-4 h-4" />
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
                  className="h-8 w-8 p-0 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 text-xs mt-2">
              <div>
                <span style={{ color: themeColors.secondary }}>{t.projects.table.time}: </span>
                <span className="font-medium" style={{ color: themeColors.primary }}>
                  {project.timeSpent || 0}h / {project.budgetHours}h
                </span>
              </div>
              <div>
                <span style={{ color: themeColors.secondary }}>{t.projects.table.rate}: </span>
                <span className="font-medium" style={{ color: themeColors.primary }}>
                  {formatCurrency(project.hourlyRate)}/h
                </span>
              </div>
              <div>
                <span style={{ color: themeColors.secondary }}>{t.projects.table.budget}: </span>
                <span className="font-medium" style={{ color: themeColors.primary }}>
                  {formatCurrency(project.budgetUsed || 0)}
                </span>
              </div>
            </div>

            {/* Tasks */}
            {project.tasks && project.tasks.length > 0 && (
              <div className="mt-2">
                <TaskBadges tasks={project.tasks} themeColors={themeColors} noTasksText={t.projects.table.noTasks} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectTable;
