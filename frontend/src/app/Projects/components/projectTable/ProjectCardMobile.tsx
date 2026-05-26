'use client';

import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, ListTodo } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { TaskBadges } from './TaskBadges';
import { getStatusBadgeStyle } from './statusBadge';

interface ProjectCardMobileProps {
  project: ProjectEntry;
  onStatusToggle: (project: ProjectEntry) => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (id: number) => void;
  formatCurrency: (amount: number) => string;
}

export function ProjectCardMobile({
  project,
  onStatusToggle,
  onEditProject,
  onDeleteProject,
  formatCurrency,
}: ProjectCardMobileProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div className="p-3 sm:p-4" style={{ backgroundColor: themeColors.background }}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-medium truncate" style={{ color: themeColors.primary }}>{project.name}</h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <Badge
              className="text-xs cursor-pointer transition-colors"
              style={getStatusBadgeStyle(project.status || 'in-progress', themeColors)}
              onClick={() => onStatusToggle(project)}
            >
              {project.status === 'in-progress' ? t.projects.filters.inProgress : t.projects.filters.completed}
            </Badge>
            {project.client && (
              <span className="text-xs" style={{ color: themeColors.secondary }}>{project.client}</span>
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mt-2">
        <div>
          <span style={{ color: themeColors.secondary }}>{t.projects.table.time}: </span>
          <span className="font-medium" style={{ color: themeColors.primary }}>
            {project.timeSpent || 0}h / {project.budgetHours}h
          </span>
        </div>
        <div>
          <span style={{ color: themeColors.secondary }}>{t.projects.table.rate}: </span>
          <span className="font-medium" style={{ color: themeColors.primary }}>{formatCurrency(project.hourlyRate)}/h</span>
        </div>
        <div>
          <span style={{ color: themeColors.secondary }}>{t.projects.table.budget}: </span>
          <span className="font-medium" style={{ color: themeColors.primary }}>{formatCurrency(project.budgetUsed || 0)}</span>
        </div>
      </div>

      {project.tasks && project.tasks.length > 0 && (
        <div className="mt-2">
          <TaskBadges tasks={project.tasks} themeColors={themeColors} noTasksText={t.projects.table.noTasks} />
        </div>
      )}
    </div>
  );
}
