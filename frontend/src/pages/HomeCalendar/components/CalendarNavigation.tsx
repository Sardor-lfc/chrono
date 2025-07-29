"use client";

export function useCalendarNavigation(
  setDate: React.Dispatch<React.SetStateAction<Date>>,
  setShowActivityForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowClientForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowProjectForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowTaskForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowSessionForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowPlannedSessionForm: React.Dispatch<React.SetStateAction<boolean>>,
  setShowPlanScheduleForm: React.Dispatch<React.SetStateAction<boolean>>,
  handleRefreshSchedule: () => void,
  handleClearSchedule: () => void
) {
  
  // Navigation handlers
  const handleNavigate = (action: 'PREV' | 'NEXT' | 'TODAY') => {
    const newDate = new Date();
    switch (action) {
      case 'PREV':
        newDate.setDate(newDate.getDate() - 1);
        break;
      case 'NEXT':
        newDate.setDate(newDate.getDate() + 1);
        break;
      case 'TODAY':
        setDate(new Date());
        return;
    }
    setDate(newDate);
  };

  // Menu action handler
  const handleMenuAction = (action: string) => {
    switch (action) {
      case 'addActivity':
        setShowActivityForm(true);
        break;
      case 'addClient':
        setShowClientForm(true);
        break;
      case 'addProject':
        setShowProjectForm(true);
        break;
      case 'addTask':
        setShowTaskForm(true);
        break;
      case 'addSession':
        setShowSessionForm(true);
        break;
      case 'addPlannedSession':
        setShowPlannedSessionForm(true);
        break;
      case 'addPlanSchedule':
        setShowPlanScheduleForm(true);
        break;
      case 'refreshSchedule':
        handleRefreshSchedule();
        break;
      case 'clearSchedule':
        handleClearSchedule();
        break;
    }
  };

  // Event handlers for calendar events
  const handleEditEvent = (
    data: any,
    handleEditActivity: (data: any) => void,
    handleEditClient: (data: any) => void,
    handleEditProject: (data: any) => void,
    handleEditTask: (data: any) => void,
    handleEditSession: (data: any) => void
  ) => {
    const entityType = data?.type || 'activity';
    switch (entityType) {
      case 'activity':
        handleEditActivity(data);
        break;
      case 'client':
        handleEditClient(data);
        break;
      case 'project':
        handleEditProject(data);
        break;  
      case 'task':
        handleEditTask(data);
        break;
      case 'session':
        handleEditSession(data);
        break;
    }
  };

  const handleDeleteEvent = (
    id: number,
    activeTab: string,
    handleDeleteActivity: (id: number) => void,
    handleDeleteClient: (id: number) => void,
    handleDeleteProject: (id: number) => void,
    handleDeleteTask: (id: number) => void,
    handleDeleteSession: (id: number) => void
  ) => {
    const entityType = activeTab.toLowerCase();
    switch (entityType) {
      case 'activity':
        handleDeleteActivity(id);
        break;
      case 'client':
        handleDeleteClient(id);
        break;
      case 'project':
        handleDeleteProject(id);
        break;
      case 'task':
        handleDeleteTask(id);
        break;
      case 'session':
        handleDeleteSession(id);
        break;
    }
  };

  return {
    handleNavigate,
    handleMenuAction,
    handleEditEvent,
    handleDeleteEvent,
  };
} 