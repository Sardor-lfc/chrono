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
        console.error('Failed to load projects:', err);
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
      console.error('Failed to load tasks:', err);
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
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse" style={{ color: themeColors.secondary }}>{t.kanban.loading.general}</div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p style={{ color: themeColors.secondary }}>{t.kanban.auth.loginRequired}</p>
        <Button onClick={() => window.location.href = '/login'}>{t.kanban.auth.goToLogin}</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <LayoutGrid className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: themeColors.primary }} />
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.primary }}>
            {t.kanban.header.title}
          </h1>
        </div>
        <p className="text-sm sm:text-base" style={{ color: themeColors.secondary }}>{t.kanban.header.subtitle}</p>
      </div>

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
        <div
          className="flex flex-col items-center justify-center py-12 sm:py-20 rounded-lg border-2 border-dashed px-4"
          style={{ borderColor: themeColors.border }}
        >
          <LayoutGrid className="h-10 w-10 sm:h-12 sm:w-12 mb-4" style={{ color: themeColors.secondary, opacity: 0.4 }} />
          <p className="text-center" style={{ color: themeColors.secondary }}>
            {isLoadingProjects ? t.kanban.loading.projects : projects.length === 0 ? t.kanban.project.noProjectsHint : t.kanban.project.selectToView}
          </p>
        </div>
      ) : (
        <KanbanBoard
          tasks={tasks}
          projectId={selectedProject.id!}
          isLoading={isLoadingTasks}
          onRefresh={loadTasks}
        />
      )}
    </div>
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
