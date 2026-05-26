'use client';

import React from 'react';
import { ProjectEntry } from '@/types/ProjectEntry';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { ProjectTableRow } from './projectTable/ProjectTableRow';
import { ProjectCardMobile } from './projectTable/ProjectCardMobile';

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
      <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

  if (projects.length === 0) {
    return <EmptyState color={themeColors.secondary} text={t.projects.table.noProjects} />;
  }

  const columns = [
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

  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '40' }}
    >
      <div className="hidden lg:block">
        <div
          className="px-6 py-3 border-b"
          style={{ backgroundColor: themeColors.secondary + '10', borderColor: themeColors.secondary + '40' }}
        >
          <div className="grid grid-cols-12 gap-4 text-sm font-medium" style={{ color: themeColors.primary }}>
            {columns.map((col) => (
              <div key={col.key} className={`col-span-${col.span}`}>{col.label}</div>
            ))}
          </div>
        </div>

        <div className="divide-y" style={{ borderColor: themeColors.secondary + '30' }}>
          {projects.map((project) => (
            <ProjectTableRow
              key={project.id}
              project={project}
              onStatusToggle={onStatusToggle}
              onEditProject={onEditProject}
              onDeleteProject={onDeleteProject}
              formatCurrency={formatCurrency}
              formatDate={formatDate}
            />
          ))}
        </div>
      </div>

      <div className="lg:hidden divide-y" style={{ borderColor: themeColors.secondary + '20' }}>
        {projects.map((project) => (
          <ProjectCardMobile
            key={project.id}
            project={project}
            onStatusToggle={onStatusToggle}
            onEditProject={onEditProject}
            onDeleteProject={onDeleteProject}
            formatCurrency={formatCurrency}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectTable;
