'use client';

import { ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, CheckCircle, Clock, ListTodo } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { TaskBadges } from './TaskBadges';
import { getStatusBadgeStyle } from './statusBadge';

interface ProjectTableRowProps {
  project: ProjectEntry;
  onStatusToggle: (project: ProjectEntry) => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (id: number) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (dateString: string) => string;
}

export function ProjectTableRow({
  project,
  onStatusToggle,
  onEditProject,
  onDeleteProject,
  formatCurrency,
  formatDate,
}: ProjectTableRowProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div className="px-6 py-4 transition-colors" style={{ backgroundColor: themeColors.background }}>
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-2">
          <div className="font-medium" style={{ color: themeColors.primary }}>{project.name}</div>
          <div className="text-sm" style={{ color: themeColors.secondary }}>
            {formatCurrency(project.budgetUsed || 0)} {t.projects.table.used}
          </div>
        </div>

        <div className="col-span-1">
          <Badge
            className="text-xs cursor-pointer transition-colors"
            style={getStatusBadgeStyle(project.status || 'in-progress', themeColors)}
            onClick={() => onStatusToggle(project)}
            title={project.status === 'in-progress' ? t.projects.table.markAsCompleted : t.projects.table.markAsInProgress}
          >
            {project.status === 'in-progress' ? t.projects.filters.inProgress : t.projects.filters.completed}
          </Badge>
        </div>

        <div className="col-span-1">
          <span className="text-sm" style={{ color: themeColors.primary }}>{project.team}</span>
        </div>

        <div className="col-span-1">
          <span className="text-sm" style={{ color: themeColors.primary }}>{project.client}</span>
        </div>

        <div className="col-span-1">
          <div className="text-sm font-medium" style={{ color: themeColors.primary }}>{project.timeSpent || 0}h</div>
          <div className="text-xs" style={{ color: themeColors.secondary }}>{t.projects.table.of} {project.budgetHours}h</div>
        </div>

        <div className="col-span-1">
          <div className="text-sm font-medium" style={{ color: themeColors.primary }}>{formatCurrency(project.budgetUsed || 0)}</div>
        </div>

        <div className="col-span-1">
          <span className="text-sm" style={{ color: themeColors.primary }}>{formatCurrency(project.hourlyRate)}/h</span>
        </div>

        <div className="col-span-2">
          <TaskBadges tasks={project.tasks || []} themeColors={themeColors} noTasksText={t.projects.table.noTasks} />
        </div>

        <div className="col-span-1">
          <span className="text-sm" style={{ color: themeColors.secondary }}>{formatDate(project.lastActivity || '')}</span>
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
              style={{ color: project.status === 'completed' ? themeColors.primary : themeColors.accent }}
              title={project.status === 'in-progress' ? t.projects.table.markAsCompleted : t.projects.table.markAsInProgress}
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
  );
}
