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
import type { PlanningTask, ProjectEntryDTO } from '@/types';

export default function KanbanPage() {
  const { data: session, status } = useSession();
  const { themeColors } = useTheme();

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
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-gray-600">Please log in to access the Kanban board.</p>
        <Button onClick={() => window.location.href = '/login'}>Go to Login</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <LayoutGrid className="h-6 w-6" style={{ color: themeColors.primary }} />
          <h1 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
            Kanban Board
          </h1>
        </div>
        <p className="text-gray-500">Drag and drop tasks between columns to update their status.</p>
      </div>

      {/* project selector */}
      <div className="mb-6">
        <Popover open={projectDropdownOpen} onOpenChange={setProjectDropdownOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="min-w-[200px] justify-between" disabled={isLoadingProjects}>
              {isLoadingProjects ? 'Loading projects...' : selectedProject ? (
                <span className="truncate">{selectedProject.name}</span>
              ) : 'Select a project'}
              <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[240px] p-1" align="start">
            {projects.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-500">No projects found</div>
            ) : (
              <div className="max-h-[300px] overflow-y-auto">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleSelectProject(project)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 transition-colors ${selectedProject?.id === project.id ? 'bg-gray-100 font-medium' : ''}`}
                  >
                    <div className="truncate">{project.name}</div>
                    <div className="text-xs text-gray-400 truncate">{project.client}</div>
                  </button>
                ))}
              </div>
            )}
          </PopoverContent>
        </Popover>
      </div>

      {!selectedProject ? (
        <div
          className="flex flex-col items-center justify-center py-20 rounded-lg border-2 border-dashed"
          style={{ borderColor: themeColors.border }}
        >
          <LayoutGrid className="h-12 w-12 text-gray-300 mb-4" />
          <p className="text-gray-500 text-center">
            {isLoadingProjects ? 'Loading projects...' : projects.length === 0 ? 'No projects found. Create a project first.' : 'Select a project to view its Kanban board.'}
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
