"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Calendar as BigCalendar, View, Views } from "react-big-calendar";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  Plus,
  X,
  Clock,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Edit,
  Trash2
} from "lucide-react";
import { localizer } from "@/lib/localizer";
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
  ActivityForm,
  ProjectEntryForm,
  ClientEntryForm,
  TaskEntryForm,
  SessionForm,
  PlannedSessionForm,
  PlanScheduleForm
} from "@/components/calendar/FormsCollection";
import SuccessModal from "@/components/calendar/SuccessModal";
import PDFReportsModal from "@/components/calendar/PDFReportsModal";

// Import utils
import {
  generateCalendarEvents,
  calculateDailyStats,
  formatDuration
} from "@/lib/calendar/calendarUtils";
import { refreshClientNames } from "@/lib/calendar/constants";

const Calendar = ({ onStatsChange = () => {} }: CalendarProps) => {
  const views = [
    { id: Views.DAY, label: 'Day' },
    { id: Views.WEEK, label: 'Week' },
    { id: Views.MONTH, label: 'Month' },
    { id: Views.MONTH, label: 'Year' },
    { id: Views.AGENDA, label: 'Custom' }
  ];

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

  // Function to get menu items based on active tab
  const getTabMenuItems = () => {
    switch(activeTab) {
      case 'Activity':
        return [
          { label: 'Add Activity', icon: Plus, onClick: () => setShowActivityForm(true) }
        ];
      case 'Clients':
        return [
          { label: 'Add Client Meeting', icon: Plus, onClick: () => setShowClientForm(true) },
          { label: 'New Client Call', icon: Video, onClick: () => setShowClientForm(true) }
        ];
      case 'Projects':
        return [
          { label: 'Add Project Task', icon: Plus, onClick: () => setShowProjectForm(true) },
          { label: 'Project Review', icon: CheckSquare, onClick: () => setShowProjectForm(true) }
        ];
      case 'Tasks':
        return [
          { label: 'Add Task', icon: Plus, onClick: () => setShowTaskForm(true) },
          { label: 'Quick Task', icon: Clock, onClick: () => setShowTaskForm(true) }
        ];
      case 'Sessions':
        return [
          { label: 'Add Session', icon: Plus, onClick: () => setShowSessionForm(true) },
          { label: 'Add Planned Session', icon: Plus, onClick: () => setShowPlannedSessionForm(true) },
          { label: 'Add Plan Schedule', icon: Plus, onClick: () => setShowPlanScheduleForm(true) },
          { label: 'Refresh Schedule', icon: ChevronRight, onClick: handleRefreshSchedule },
          { label: 'Clear Schedule', icon: X, onClick: handleClearSchedule }
        ];
      default:
        return [];
    }
  };

  const calendarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch data from backend on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, activitiesRes, clientsRes, tasksRes, sessionsRes] = await Promise.all([
          fetch('http://localhost:8080/api/projects'),
          fetch('http://localhost:8080/api/activities'),
          fetch('http://localhost:8080/api/clients'),
          fetch('http://localhost:8080/api/tasks'),
          fetch('http://localhost:8080/api/sessions')
        ]);

        if (projectsRes.ok) setProjectEntries(await projectsRes.json());
        if (activitiesRes.ok) setActivities(await activitiesRes.json());
        if (clientsRes.ok) {
          const clientsData = await clientsRes.json();
          // Transform ClientEntryDTO to ClientEntryFormData
          const transformedClients = clientsData.map((client: any) => ({
            id: client.id,
            startTime: client.startTime,
            endTime: client.endTime,
            client: client.clientName || 'Unnamed Client', // Map clientName to client
            description: client.description || ''
          }));
          setClientEntries(transformedClients);
        }
        if (tasksRes.ok) setTaskEntries(await tasksRes.json());
        if (sessionsRes.ok) setSessions(await sessionsRes.json());
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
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
          // Refresh the client constants so they appear in the dropdown
          await refreshClientNames();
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

  const productivityTabs = [
    { id: 'Activity', label: 'Activity', icon: Activity, color: 'blue' },
    { id: 'Clients', label: 'Clients', icon: Users, color: 'emerald' },
    { id: 'Projects', label: 'Projects', icon: FolderKanban, color: 'purple' },
    { id: 'Tasks', label: 'Tasks', icon: CheckSquare, color: 'amber' },
    { id: 'Sessions', label: 'Sessions', icon: Video, color: 'rose' },
  ];

  const getTabColor = (color: string, isActive: boolean) => {
    const colors = {
      blue: isActive ? 'bg-blue-500 text-white' : 'text-blue-600 hover:bg-blue-50',
      emerald: isActive ? 'bg-emerald-500 text-white' : 'text-emerald-600 hover:bg-emerald-50',
      purple: isActive ? 'bg-purple-500 text-white' : 'text-purple-600 hover:bg-purple-50',
      amber: isActive ? 'bg-amber-500 text-white' : 'text-amber-600 hover:bg-amber-50',
      rose: isActive ? 'bg-rose-500 text-white' : 'text-rose-600 hover:bg-rose-50',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  // Custom Event Component with inline edit/delete buttons
  const CustomEvent = ({ event }: { event: CalendarEvent }) => {
    const entityType = event.resource?.type;
    const hasId = event.resource?.data?.id;
    
    const getDisplayTitle = () => {
      switch (entityType) {
        case 'activity':
          return event.resource?.data?.category || event.title;
        case 'client':
          return event.resource?.data?.client || event.title;
        case 'project':
          return event.resource?.data?.project || event.title;
        case 'task':
          return event.resource?.data?.task || event.title;
        case 'session':
          return event.resource?.data?.type || event.title;
        default:
          return event.title;
      }
    };

    const handleEdit = () => {
      switch (entityType) {
        case 'activity':
          handleEditActivity(event.resource?.data);
          break;
        case 'client':
          handleEditClient(event.resource?.data);
          break;
        case 'project':
          handleEditProject(event.resource?.data);
          break;  
        case 'task':
          handleEditTask(event.resource?.data);
          break;
        case 'session':
          handleEditSession(event.resource?.data);
          break;
      }
    };

    const handleDelete = () => {
      const id = event.resource?.data?.id;
      if (!id) return;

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
      <div className="h-full w-full flex items-center justify-between p-1 text-xs">
        <div className="flex-1 min-w-0">
          <div className="truncate font-medium">
            {getDisplayTitle()}
          </div>
          <div className="truncate text-[10px] opacity-75">
            {event.resource?.data?.startTime} - {event.resource?.data?.endTime}
          </div>
        </div>
        
        {hasId && (
          <div className="flex gap-1 ml-1">
            <button
              className="p-1 hover:bg-white/20 rounded transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              title="Edit"
            >
              <Edit size={10} className="text-white" />
            </button>
            <button
              className="p-1 hover:bg-white/20 rounded transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              title="Delete"
            >
              <Trash2 size={10} className="text-white" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderCalendarContent = () => {
    return (
      <div className="w-full h-full relative" ref={calendarRef}>
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          view={selectedView}
          views={[Views.DAY, Views.WEEK, Views.MONTH, Views.AGENDA]}
          date={date}
          onNavigate={(newDate: Date) => setDate(newDate)}
          onView={setSelectedView}
          step={15}
          timeslots={4}
          toolbar={false}
          className="rize-calendar"
          components={{
            event: CustomEvent
          }}
          eventPropGetter={(event) => {
            const type = event.resource?.type;
            let backgroundColor = '#3b82f6';
            let borderColor = '#2563eb';
            
            switch (type) {
              case 'activity':
                backgroundColor = '#3b82f6';
                borderColor = '#2563eb';
                break;
              case 'client':
                backgroundColor = '#10b981';
                borderColor = '#059669';
                break;
              case 'project':
                backgroundColor = '#8b5cf6';
                borderColor = '#7c3aed';
                break;
              case 'task':
                backgroundColor = '#f59e0b';
                borderColor = '#d97706';
                break;
              case 'session':
                backgroundColor = '#ef4444';
                borderColor = '#dc2626';
                break;
            }
            
            return {
              style: {
                backgroundColor,
                borderColor,
                color: 'white',
                border: `1px solid ${borderColor}`,
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '500',
                minHeight: '28px'
              }
            };
          }}
        />
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Minimal Top Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 px-4 py-3">
        <div className="flex items-center justify-between w-full">
          {/* Minimal Navigation */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="sm"
                className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
                onClick={() => handleNavigate('PREV')}
              >
                <ChevronLeft className="h-4 w-4 text-slate-600" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
                onClick={() => handleNavigate('NEXT')}
              >
                <ChevronRight className="h-4 w-4 text-slate-600" />
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-light text-slate-800 tracking-tight">
                {format(date, "EEEE, MMMM d, yyyy")}
              </h1>
            </div>
          </div>

          {/* Clean View Controls */}
          <div className="flex items-center gap-1 bg-slate-100/80 rounded-full p-1">
            {views.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedView(v.id)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                  ${selectedView === v.id 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }
                `}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Productivity Tabs */}
      <div className="px-4 py-2">
        <div className="w-full">
          <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-2xl p-2 border border-slate-200/60 justify-between items-center">
            <div className="flex gap-2">
              {productivityTabs.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                const isPopupVisible = showTabPopup && isActive;

                return (
                  <div key={tab.id} className="relative flex items-center">
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300
                        ${isActive 
                          ? `${getTabColor(tab.color, true)} shadow-lg shadow-current/20` 
                          : `${getTabColor(tab.color, false)} hover:bg-white/80`
                        }
                      `}
                    >
                      <IconComponent className="h-4 w-4" />
                      {tab.label}
                    </button>
                    
                    {/* Three Dots Button + Popup */}
                    <div className="relative ml-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveTab(tab.id);
                          setShowTabPopup(isPopupVisible ? false : true);
                        }}
                      >
                        <MoreVertical className="h-4 w-4 text-slate-500" />
                      </Button>

                      {/* Popup to the right of the button */}
                      {isPopupVisible && (
                        <div 
                          className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 min-w-[200px]"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {getTabMenuItems().map((item) => (
                            <button 
                              key={item.label}
                              className="w-full px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors border-b border-slate-50 last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
                              onClick={() => {
                                setShowTabPopup(false);
                                item.onClick?.();
                              }}
                            >
                              <item.icon size={16} className="text-slate-400" />
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Full Width Calendar */}
      <div className="flex-1 px-4 pb-4" ref={containerRef}>
        <div className="w-full h-full">
          <div className="h-full bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm relative z-[1]">
            <div className="h-full p-4">
              {renderCalendarContent()}
            </div>
          </div>
        </div>
      </div>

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
      {showActivityForm && (
        <ActivityForm 
          onClose={() => {
            setShowActivityForm(false);
            setEditingActivity(null);
            setSuccessModal(prev => ({ ...prev, isOpen: false }));
          }} 
          onSubmit={handleActivitySubmit}
          editingActivity={editingActivity}
        />
      )}
      
      {showProjectForm && (
        <ProjectEntryForm 
          onClose={() => {
            setShowProjectForm(false);
            setEditingProject(null);
            setSuccessModal(prev => ({ ...prev, isOpen: false }));
          }} 
          onSubmit={handleProjectSubmit}
          editingProject={editingProject}
        />
      )}
      
      {showClientForm && (
        <ClientEntryForm 
          onClose={() => {
            setShowClientForm(false);
            setEditingClient(null);
            setSuccessModal(prev => ({ ...prev, isOpen: false }));
          }} 
          onSubmit={handleClientSubmit}
          editingClient={editingClient}
        />
      )}
      
      {showTaskForm && (
        <TaskEntryForm 
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
            setSuccessModal(prev => ({ ...prev, isOpen: false }));
          }} 
          onSubmit={handleTaskSubmit}
          editingTask={editingTask}
        />
      )}
      
      {showSessionForm && (
        <SessionForm 
          onClose={() => {
            setShowSessionForm(false);
            setEditingSession(null);
            setSuccessModal(prev => ({ ...prev, isOpen: false }));
          }} 
          onSubmit={handleSessionSubmit}
          editingSession={editingSession}
        />
      )}
      
      {showPlannedSessionForm && (
        <PlannedSessionForm 
          onClose={() => setShowPlannedSessionForm(false)} 
          onSubmit={handlePlannedSessionSubmit}
        />
      )}
      
      {showPlanScheduleForm && (
        <PlanScheduleForm 
          onClose={() => setShowPlanScheduleForm(false)} 
          onSubmit={handlePlanScheduleSubmit}
        />
      )}
    </div>
  );
};

export default Calendar;
