"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { View, Views } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/app/globals.css";

// Import types
import {
  CalendarEvent,
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData,
  CalendarProps
} from "@/types/calendar-types";

// Import components
import {
  CalendarHeader,
  ProductivityTabs,
  CalendarView,
  FormModals,
  DataManager
} from "./components";
import SuccessModal from "@/components/calendar/SuccessModal";
import PDFReportsModal from "@/components/calendar/PDFReportsModal";

// Import utils
import {
  generateCalendarEvents,
  calculateDailyStats
} from "@/lib/calendar/calendarUtils";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  // State management
  const [selectedView, setSelectedView] = useState<View>(Views.DAY);
  const [date, setDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('Activity');
  const [activities, setActivities] = useState<ActivityFormData[]>([]);
  const [clientEntries, setClientEntries] = useState<ClientEntryFormData[]>([]);
  const [projectEntries, setProjectEntries] = useState<EntryFormData[]>([]);
  const [taskEntries, setTaskEntries] = useState<TaskEntryFormData[]>([]);
  const [sessions, setSessions] = useState<SessionFormData[]>([]);
  
  // Form state management
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [showPlannedSessionForm, setShowPlannedSessionForm] = useState(false);
  const [showPlanScheduleForm, setShowPlanScheduleForm] = useState(false);
  const [showTabPopup, setShowTabPopup] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityFormData | null>(null);
  const [editingClient, setEditingClient] = useState<ClientEntryFormData | null>(null);
  const [editingProject, setEditingProject] = useState<EntryFormData | null>(null);
  const [editingTask, setEditingTask] = useState<TaskEntryFormData | null>(null);
  const [editingSession, setEditingSession] = useState<SessionFormData | null>(null);
  const [showPDFReports, setShowPDFReports] = useState(false);

  const [successModal, setSuccessModal] = useState<{
    isOpen: boolean;
    title: string;
    data: any;
  }>({
    isOpen: false,
    title: '',
    data: null,
  });

  // Memoize calendar events and daily stats to prevent infinite re-renders
  const events = useMemo(() => 
    generateCalendarEvents(activities, clientEntries, projectEntries, taskEntries, sessions),
    [activities, clientEntries, projectEntries, taskEntries, sessions]
  );
  
  const dailyStats = useMemo(() => 
    calculateDailyStats(activities, clientEntries, projectEntries, taskEntries, sessions),
    [activities, clientEntries, projectEntries, taskEntries, sessions]
  );

  // Memoize the onStatsChange callback to prevent dependency changes
  const handleStatsChange = useCallback((stats: any) => {
    if (onStatsChange) {
      onStatsChange(stats);
    }
  }, [onStatsChange]);

  // Send stats to parent component when they change
  useEffect(() => {
    handleStatsChange(dailyStats);
  }, [dailyStats, handleStatsChange]);

  // Listen for PDF reports modal open event from PieChart
  useEffect(() => {
    const handleOpenPDFReports = () => {
      setShowPDFReports(true);
    };

    window.addEventListener('openPDFReports', handleOpenPDFReports);
    return () => {
      window.removeEventListener('openPDFReports', handleOpenPDFReports);
    };
  }, []);

  // Navigation handlers
  const handleNavigate = (action: 'PREV' | 'NEXT' | 'TODAY') => {
    const newDate = new Date(date);
    switch (action) {
      case 'PREV':
        newDate.setDate(newDate.getDate() - 1);
        break;
      case 'NEXT':
        newDate.setDate(newDate.getDate() + 1);
        break;
      case 'TODAY':
        return setDate(new Date());
    }
    setDate(newDate);
  };

  // Activity CRUD operations
  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      console.log('Activity submission started:', data);
      
      if (editingActivity && editingActivity.id) {
        // Update existing activity
        const response = await fetch(`http://localhost:8080/api/activities/${editingActivity.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedActivity = await response.json();
          setActivities(prev => prev.map(activity => 
            activity.id === editingActivity.id ? updatedActivity : activity
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Activity Updated Successfully',
            data: updatedActivity,
          });
        }
      } else {
        // Create new activity - use backend response with ID
        const response = await fetch('http://localhost:8080/api/activities', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newActivity = await response.json();
          setActivities(prev => [...prev, newActivity]); // Use backend response with ID
          setSuccessModal({
            isOpen: true,
            title: 'Activity Added Successfully',
            data: newActivity,
          });
        }
      }
      
      setShowActivityForm(false);
      setEditingActivity(null);
      console.log('Success modal should be visible now');
    } catch (error) {
      console.error('Error submitting activity:', error);
    }
  };

  const handleEditActivity = (activity: ActivityFormData) => {
    setEditingActivity(activity);
    setShowActivityForm(true);
  };

  const handleDeleteActivity = async (activityId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/activities/${activityId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setActivities(prev => prev.filter(activity => activity.id !== activityId));
        setSuccessModal({
          isOpen: true,
          title: 'Activity Deleted Successfully',
          data: { message: 'Activity has been removed from your calendar' },
        });
      }

    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  // Client CRUD operations
  const handleClientSubmit = async (data: ClientEntryFormData) => {
    try {
      console.log('Client submission started:', data);
      
      if (editingClient && editingClient.id) {
        // Update existing client - transform data to match backend DTO
        const backendData = {
          startTime: data.startTime,
          endTime: data.endTime,
          clientName: data.client, // Map client field to clientName for backend
          description: data.description,
          maxHours: 40, // Default value, can be made configurable
          hourlyRate: 100, // Default value, can be made configurable
          projects: "", // Default empty projects
          team: "Default Team", // Default team
          status: "active"
        };
        
        const response = await fetch(`http://localhost:8080/api/clients/${editingClient.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          const updatedClientDTO = await response.json();
          // Transform ClientEntryDTO to ClientEntryFormData
          const updatedClient = {
            id: updatedClientDTO.id,
            startTime: updatedClientDTO.startTime,
            endTime: updatedClientDTO.endTime,
            client: updatedClientDTO.clientName || 'Unnamed Client',
            description: updatedClientDTO.description || ''
          };
          setClientEntries(prev => prev.map(client => 
            client.id === editingClient.id ? updatedClient : client
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Updated Successfully',
            data: updatedClient,
          });
        }
      } else {
        // Create new client entry - transform data to match backend DTO
        const backendData = {
          startTime: data.startTime,
          endTime: data.endTime,
          clientName: data.client, // Map client field to clientName for backend
          description: data.description,
          maxHours: 40, // Default value, can be made configurable
          hourlyRate: 100, // Default value, can be made configurable
          projects: "", // Default empty projects
          team: "Default Team", // Default team
          status: "active"
        };
        
        const response = await fetch('http://localhost:8080/api/clients', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          const newClientDTO = await response.json();
          // Transform ClientEntryDTO to ClientEntryFormData
          const newClient = {
            id: newClientDTO.id,
            startTime: newClientDTO.startTime,
            endTime: newClientDTO.endTime,
            client: newClientDTO.clientName || 'Unnamed Client',
            description: newClientDTO.description || ''
          };
          setClientEntries(prev => [...prev, newClient]); // Use backend response with ID
          setSuccessModal({
            isOpen: true,
            title: 'Client Entry Added Successfully',
            data: newClient,
          });
        }
      }
      
      setShowClientForm(false);
      setEditingClient(null);
    } catch (error) {
      console.error('Error submitting client:', error);
    }
  };

  const handleEditClient = (client: ClientEntryFormData) => {
    setEditingClient(client);
    setShowClientForm(true);
  };

  const handleDeleteClient = async (clientId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/clients/${clientId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setClientEntries(prev => prev.filter(client => client.id !== clientId));
        setSuccessModal({
          isOpen: true,
          title: 'Client Entry Deleted Successfully',
          data: { message: 'Client entry has been removed from your calendar' },
        });
      }

    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  // Project CRUD operations
  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      console.log('Project submission started:', data);
      
      if (editingProject && editingProject.id) {
        // Update existing project
        const response = await fetch(`http://localhost:8080/api/projects/${editingProject.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedProject = await response.json();
          setProjectEntries(prev => prev.map(project => 
            project.id === editingProject.id ? updatedProject : project
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Updated Successfully',
            data: updatedProject,
          });
        }
      } else {
        // Create new project entry - use backend response with ID
        const response = await fetch('http://localhost:8080/api/projects', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newProject = await response.json();
          setProjectEntries(prev => [...prev, newProject]); // Use backend response with ID
          setSuccessModal({
            isOpen: true,
            title: 'Project Entry Added Successfully',
            data: newProject,
          });
        }
      }
      
      setShowProjectForm(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error submitting project:', error);
    }
  };

  const handleEditProject = (project: EntryFormData) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const handleDeleteProject = async (projectId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProjectEntries(prev => prev.filter(project => project.id !== projectId));
        setSuccessModal({
          isOpen: true,
          title: 'Project Entry Deleted Successfully',
          data: { message: 'Project entry has been removed from your calendar' },
        });
      }

    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  // Task CRUD operations
  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      console.log('Calendar handleTaskSubmit called with data:', data);
      
      if (editingTask && editingTask.id) {
        // Update existing task
        console.log('Updating existing task with ID:', editingTask.id);
        const response = await fetch(`http://localhost:8080/api/tasks/${editingTask.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        console.log('PUT response status:', response.status);
        if (response.ok) {
          const updatedTask = await response.json();
          console.log('Task updated successfully:', updatedTask);
          setTaskEntries(prev => prev.map(task => 
            task.id === editingTask.id ? updatedTask : task
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Updated Successfully',
            data: updatedTask,
          });
        } else {
          console.error('Failed to update task. Response:', response.status, await response.text());
        }
      } else {
        // Create new task entry - transform data to match backend DTO
        console.log('Creating new task entry');
        
        // Calculate hours from time difference
        const calculateHours = (startTime: string, endTime: string) => {
          const start = new Date(`2000-01-01T${startTime}`);
          const end = new Date(`2000-01-01T${endTime}`);
          return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        };
        
        const backendData = {
          taskName: data.task,
          description: data.description,
          hoursToSpend: calculateHours(data.startTime, data.endTime),
          budgetHours: calculateHours(data.startTime, data.endTime),
          project: "Default Project", // You can make this dynamic later
          team: "Default Team", // You can make this dynamic later
          status: "In Progress"
        };
        
        console.log('Transformed data for backend:', backendData);
        
        const response = await fetch('http://localhost:8080/api/tasks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(backendData),
        });

        console.log('POST response status:', response.status);
        if (response.ok) {
          const backendTask = await response.json();
          console.log('New task created successfully:', backendTask);
          
          // Transform backend response to frontend format
          const frontendTask = {
            id: backendTask.id,
            startTime: data.startTime,
            endTime: data.endTime,
            task: backendTask.taskName,
            description: backendTask.description
          };
          
          console.log('Transformed task for frontend:', frontendTask);
          
          setTaskEntries(prev => {
            const updated = [...prev, frontendTask];
            console.log('Updated taskEntries:', updated);
            return updated;
          });
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Added Successfully',
            data: frontendTask,
          });
        } else {
          console.error('Failed to create task. Response:', response.status, await response.text());
        }
      }
      
      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Error submitting task:', error);
    }
  };

  const handleEditTask = (task: TaskEntryFormData) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTaskEntries(prev => prev.filter(task => task.id !== taskId));
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Deleted Successfully',
          data: { message: 'Task entry has been removed from your calendar' },
        });
      }

    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // Session CRUD operations
  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      console.log('Session submission started:', data);
      
      if (editingSession && editingSession.id) {
        // Update existing session
        const response = await fetch(`http://localhost:8080/api/sessions/${editingSession.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedSession = await response.json();
          setSessions(prev => prev.map(session => 
            session.id === editingSession.id ? updatedSession : session
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Session Updated Successfully',
            data: updatedSession,
          });
        }
      } else {
        // Create new session - use backend response with ID
        const response = await fetch('http://localhost:8080/api/sessions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const newSession = await response.json();
          setSessions(prev => [...prev, newSession]); // Use backend response with ID
          setSuccessModal({
            isOpen: true,
            title: 'Session Added Successfully',
            data: newSession,
          });
        }
      }
      
      setShowSessionForm(false);
      setEditingSession(null);
    } catch (error) {
      console.error('Error submitting session:', error);
    }
  };

  const handleEditSession = (session: SessionFormData) => {
    setEditingSession(session);
    setShowSessionForm(true);
  };

  const handleDeleteSession = async (sessionId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/sessions/${sessionId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setSessions(prev => prev.filter(session => session.id !== sessionId));
        setSuccessModal({
          isOpen: true,
          title: 'Session Deleted Successfully',
          data: { message: 'Session has been removed from your calendar' },
        });
      }

    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  const handlePlannedSessionSubmit = (data: PlannedSessionFormData) => {
    console.log('Planned session submitted:', data);
  };

  const handlePlanScheduleSubmit = (data: PlanScheduleFormData) => {
    console.log('Plan schedule submitted:', data);
  };

  const handleRefreshSchedule = () => {
    console.log('Refreshing schedule...');
  };

  const handleClearSchedule = () => {
    console.log('Clearing schedule...');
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
  const handleEditEvent = (data: any) => {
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

  const handleDeleteEvent = (id: number) => {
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

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header with navigation and view controls */}
      <CalendarHeader 
        date={date}
        selectedView={selectedView}
        onNavigate={handleNavigate}
        onViewChange={setSelectedView}
      />

      {/* Productivity tabs with popup menus */}
      <ProductivityTabs
        activeTab={activeTab}
        showTabPopup={showTabPopup}
        onTabChange={setActiveTab}
        onPopupToggle={setShowTabPopup}
        onMenuAction={handleMenuAction}
      />

      {/* Main calendar view */}
      <CalendarView
        events={events}
        selectedView={selectedView}
        date={date}
        onNavigate={setDate}
        onViewChange={setSelectedView}
        onEditEvent={handleEditEvent}
        onDeleteEvent={handleDeleteEvent}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={successModal.isOpen}
        onClose={() => setSuccessModal(prev => ({ ...prev, isOpen: false }))}
        title={successModal.title}
        data={successModal.data}
      />

      {/* PDF Reports Modal */}
      <PDFReportsModal
        isOpen={showPDFReports}
        onClose={() => setShowPDFReports(false)}
        activities={activities}
        clientEntries={clientEntries}
        projectEntries={projectEntries}
        taskEntries={taskEntries}
        sessions={sessions}
      />

      {/* Form Modals */}
      <FormModals
        // Form visibility states
        showActivityForm={showActivityForm}
        showProjectForm={showProjectForm}
        showClientForm={showClientForm}
        showTaskForm={showTaskForm}
        showSessionForm={showSessionForm}
        showPlannedSessionForm={showPlannedSessionForm}
        showPlanScheduleForm={showPlanScheduleForm}
        
        // Editing states
        editingActivity={editingActivity}
        editingClient={editingClient}
        editingProject={editingProject}
        editingTask={editingTask}
        editingSession={editingSession}
        
        // Event handlers
        onCloseActivityForm={() => {
          setShowActivityForm(false);
          setEditingActivity(null);
          setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseProjectForm={() => {
          setShowProjectForm(false);
          setEditingProject(null);
          setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseClientForm={() => {
          setShowClientForm(false);
          setEditingClient(null);
          setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseTaskForm={() => {
          setShowTaskForm(false);
          setEditingTask(null);
          setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCloseSessionForm={() => {
          setShowSessionForm(false);
          setEditingSession(null);
          setSuccessModal(prev => ({ ...prev, isOpen: false }));
        }}
        onClosePlannedSessionForm={() => setShowPlannedSessionForm(false)}
        onClosePlanScheduleForm={() => setShowPlanScheduleForm(false)}
        
        // Submit handlers
        onActivitySubmit={handleActivitySubmit}
        onProjectSubmit={handleProjectSubmit}
        onClientSubmit={handleClientSubmit}
        onTaskSubmit={handleTaskSubmit}
        onSessionSubmit={handleSessionSubmit}
        onPlannedSessionSubmit={handlePlannedSessionSubmit}
        onPlanScheduleSubmit={handlePlanScheduleSubmit}
      />
    </div>
  );
};

export default Calendar;
