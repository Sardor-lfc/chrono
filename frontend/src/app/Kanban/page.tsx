'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { LayoutGrid, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useTheme } from '@/contexts/ThemeContext';
import { KanbanBoard } from './components';
import { fetchPlanningTasks } from '@/lib/api/planning/planningApi';
import { fetchProjects } from '@/lib/api/projects/projectsApi';
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { PageLayout, PageHeader } from '@/components/layout';
import { PageLoading, PageEmpty } from '@/components/layout';
import type { PlanningTask, ProjectEntryDTO } from '@/types';

function KanbanContent() {
  const { data: session, status } = useSession();
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const [projects, setProjects] = useState<ProjectEntryDTO[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectEntryDTO | null>(null);
  const [tasks, setTasks] = useState<PlanningTask[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(true);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);

  // load projects on mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
        if (data.length > 0) setSelectedProject(data[0]);
      } catch (err) {
        // projects load failed - empty state will show
      } finally {
        setIsLoadingProjects(false);
      }
    };

    if (status === 'authenticated') loadProjects();
  }, [status]);

  const loadTasks = useCallback(async () => {
    if (!selectedProject?.id) return;

    setIsLoadingTasks(true);
    try {
      const data = await fetchPlanningTasks(selectedProject.id, false);
      setTasks(data);
    } catch (err) {
      // tasks load failed - empty board will show
      setTasks([]);
    } finally {
      setIsLoadingTasks(false);
    }
  }, [selectedProject]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleSelectProject = (project: ProjectEntryDTO) => {
    setSelectedProject(project);
    setProjectDropdownOpen(false);
  };

  if (status === 'loading') {
    return (
      <PageLayout>
        <PageLoading text={t.kanban.loading.general} />
      </PageLayout>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <PageLayout>
        <PageEmpty
          icon={LayoutGrid}
          title={t.kanban.auth.loginRequired}
          action={<Button onClick={() => window.location.href = '/login'}>{t.kanban.auth.goToLogin}</Button>}
        />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title={t.kanban.header.title}
        subtitle={t.kanban.header.subtitle}
        icon={LayoutGrid}
      />

      <div className="mb-4 sm:mb-6">
        <Popover open={projectDropdownOpen} onOpenChange={setProjectDropdownOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto sm:min-w-[200px] justify-between" disabled={isLoadingProjects}>
              {isLoadingProjects ? t.kanban.loading.projects : selectedProject ? (
                <span className="truncate">{selectedProject.name}</span>
              ) : t.kanban.project.select}
              <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[240px] p-1" align="start">
            {projects.length === 0 ? (
              <div className="px-3 py-2 text-sm" style={{ color: themeColors.secondary }}>{t.kanban.project.noProjects}</div>
            ) : (
              <div className="max-h-[300px] overflow-y-auto">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleSelectProject(project)}
                    className="w-full text-left px-3 py-2 text-sm rounded-md transition-colors"
                    style={{
                      backgroundColor: selectedProject?.id === project.id ? themeColors.border + '40' : 'transparent',
                      fontWeight: selectedProject?.id === project.id ? 500 : 400
                    }}
                  >
                    <div className="truncate" style={{ color: themeColors.primary }}>{project.name}</div>
                    <div className="text-xs truncate" style={{ color: themeColors.secondary }}>{project.client}</div>
                  </button>
                ))}
              </div>
            )}
          </PopoverContent>
        </Popover>
      </div>

      {!selectedProject ? (
        <PageEmpty
          icon={LayoutGrid}
          title={isLoadingProjects ? t.kanban.loading.projects : projects.length === 0 ? t.kanban.project.noProjectsHint : t.kanban.project.selectToView}
        />
      ) : (
        <KanbanBoard
          tasks={tasks}
          projectId={selectedProject.id!}
          isLoading={isLoadingTasks}
          onRefresh={loadTasks}
        />
      )}
    </PageLayout>
  );
}

export default function KanbanPage() {
  const { data: session } = useSession();

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
      <KanbanContent />
    </TranslationProvider>
  );
}
