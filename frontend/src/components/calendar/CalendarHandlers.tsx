"use client";

import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "@/types/calendar-types";
import {
  useActivityHandlers,
  useClientHandlers,
  useProjectHandlers,
  useTaskHandlers,
  useSessionHandlers,
  usePlaceholderHandlers
} from "@/hooks/calendar";

export function useCalendarHandlers(
  setActivities: React.Dispatch<React.SetStateAction<ActivityFormData[]>>,
  setClientEntries: React.Dispatch<React.SetStateAction<ClientEntryFormData[]>>,
  setProjectEntries: React.Dispatch<React.SetStateAction<EntryFormData[]>>,
  setTaskEntries: React.Dispatch<React.SetStateAction<TaskEntryFormData[]>>,
  setSessions: React.Dispatch<React.SetStateAction<SessionFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowActivityForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowClientForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowProjectForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowTaskForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowSessionForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingActivity: React.Dispatch<React.SetStateAction<ActivityFormData | null>>,
  setEditingClient: React.Dispatch<React.SetStateAction<ClientEntryFormData | null>>,
  setEditingProject: React.Dispatch<React.SetStateAction<EntryFormData | null>>,
  setEditingTask: React.Dispatch<React.SetStateAction<TaskEntryFormData | null>>,
  setEditingSession: React.Dispatch<React.SetStateAction<SessionFormData | null>>
) {
  
  // Use individual handler hooks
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

  const sessionHandlers = useSessionHandlers(
    setSessions,
    setSuccessModal,
    setShowSessionForm,
    setEditingSession
  );

  const placeholderHandlers = usePlaceholderHandlers();

  // Function to load initial data from backend
  const loadInitialData = async () => {
    try {
      console.log('Loading initial data from backend...');
      
      // Load all data in parallel
      await Promise.all([
        activityHandlers.fetchActivities(),
        clientHandlers.fetchClients(),
        projectHandlers.fetchProjects(),
        taskHandlers.fetchTasks(),
        sessionHandlers.fetchSessions()
      ]);
      
      console.log('Initial data loaded successfully');
    } catch (error) {
      console.error('Error loading initial data:', error);
    }
  };

  return {
    // Activity handlers
    ...activityHandlers,
    
    // Client handlers
    ...clientHandlers,
    
    // Project handlers
    ...projectHandlers,
    
    // Task handlers
    ...taskHandlers,
    
    // Session handlers
    ...sessionHandlers,
    
    // Placeholder handlers
    ...placeholderHandlers,
    
    // Initial data loading
    loadInitialData,
  };
} 