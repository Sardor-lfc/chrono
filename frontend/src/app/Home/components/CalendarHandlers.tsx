"use client";

import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData
} from "../types";
import {
  useActivityHandlers,
  useClientHandlers,
  useProjectHandlers,
  useTaskHandlers,
  usePlaceholderHandlers
} from "../hooks";

export function useCalendarHandlers(
  setActivities: React.Dispatch<React.SetStateAction<ActivityFormData[]>>,
  setClientEntries: React.Dispatch<React.SetStateAction<ClientEntryFormData[]>>,
  setProjectEntries: React.Dispatch<React.SetStateAction<EntryFormData[]>>,
  setTaskEntries: React.Dispatch<React.SetStateAction<TaskEntryFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowActivityForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowClientForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowProjectForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowTaskForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingActivity: React.Dispatch<React.SetStateAction<ActivityFormData | null>>,
  setEditingClient: React.Dispatch<React.SetStateAction<ClientEntryFormData | null>>,
  setEditingProject: React.Dispatch<React.SetStateAction<EntryFormData | null>>,
  setEditingTask: React.Dispatch<React.SetStateAction<TaskEntryFormData | null>>
) {

  const activityHandlers = useActivityHandlers(
    setActivities,
    setSuccessModal,
    setShowActivityForm,
    setEditingActivity
  );

  const clientHandlers = useClientHandlers(
    setClientEntries,
    setSuccessModal,
    setShowClientForm,
    setEditingClient
  );

  const projectHandlers = useProjectHandlers(
    setProjectEntries,
    setSuccessModal,
    setShowProjectForm,
    setEditingProject
  );

  const taskHandlers = useTaskHandlers(
    setTaskEntries,
    setSuccessModal,
    setShowTaskForm,
    setEditingTask
  );

  const placeholderHandlers = usePlaceholderHandlers({
    setSuccessModal,
    fetchActivities: activityHandlers.fetchActivities
  });

  const loadInitialData = async () => {
    try {
      await Promise.all([
        activityHandlers.fetchActivities(),
        clientHandlers.fetchClients(),
        projectHandlers.fetchProjects(),
        taskHandlers.fetchTasks()
      ]);
    } catch (error) {
      console.error('Error loading initial data:', error);
    }
  };

  return {
    ...activityHandlers,
    ...clientHandlers,
    ...projectHandlers,
    ...taskHandlers,
    ...placeholderHandlers,
    loadInitialData,
  };
}
