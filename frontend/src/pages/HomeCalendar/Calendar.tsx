"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Calendar as BigCalendar, View, Views } from "react-big-calendar";
import { format, addMinutes, startOfDay, set, addHours, parse } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  MoreVertical,
  Plus,
  X,
  Clock,
  Filter,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Play,
  Pause
} from "lucide-react";
import { localizer } from "@/lib/localizer";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/app/globals.css";

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  resource?: {
    type: 'activity' | 'client' | 'project' | 'task' | 'session';
    data: any;
  };
}

interface TimeIndicator {
  top: number;
  left: number;
  time: string;
  visible: boolean;
}

interface ActivityFormData {
  startTime: string;
  endTime: string;
  category: string;
}

interface EntryFormData {
  startTime: string;
  endTime: string;
  project: string;
  description: string;
}

interface ClientEntryFormData {
  startTime: string;
  endTime: string;
  client: string;
  description: string;
}

interface TaskEntryFormData {
  startTime: string;
  endTime: string;
  task: string;
  description: string;
}

interface SessionFormData {
  startTime: string;
  endTime: string;
  type: string;
}

interface PlannedSessionFormData {
  startTime: string;
  endTime: string;
  type: string;
  title: string;
  project: string;
  client: string;
  task: string;
}

interface PlanScheduleFormData {
  description: string;
}

interface DayColumnProps {
  title: string;
  icon: React.ElementType;
  showMoreIcon?: boolean;
  activities?: ActivityFormData[];
  clientEntries?: ClientEntryFormData[];
  projectEntries?: EntryFormData[];
  taskEntries?: TaskEntryFormData[];
  sessions?: SessionFormData[];
  onAddActivity?: () => void;
  onAddProjectEntry?: () => void;
  onAddClientEntry?: () => void;
  onAddTaskEntry?: () => void;
  onAddSession?: () => void;
  onAddPlannedSession?: () => void;
  onAddPlanSchedule?: () => void;
  onRefreshSchedule?: () => void;
  onClearSchedule?: () => void;
}

const ACTIVITY_CATEGORIES = [
  "Coding",
  "Browsing",
  "Work",
  "Study", 
  "Exercise",
  "Meeting",
  "Personal",
  "Reading",
  "Writing",
  "Design",
  "Testing",
  "Research",
  "Break",
  "Other"
];

const PROJECTS = [
  "Project A",
  "Project B",
  "Project C",
  "Project D"
];

const CLIENTS = [
  "Client A",
  "Client B",
  "Client C",
  "Client D"
];

const TASKS = [
  "Task 1",
  "Task 2",
  "Task 3",
  "Task 4"
];

const SESSION_TYPES = [
  "Meeting",
  "Workshop",
  "Training",
  "Break",
  "Other"
];
 

const DayColumn = ({ 
  title, 
  icon: IconComponent,
  showMoreIcon = false,
  activities = [],
  clientEntries = [],
  projectEntries = [],
  taskEntries = [],
  sessions = [],
  onAddActivity,
  onAddProjectEntry,
  onAddClientEntry,
  onAddTaskEntry,
  onAddSession,
  onAddPlannedSession,
  onAddPlanSchedule,
  onRefreshSchedule,
  onClearSchedule
}: DayColumnProps) => {
  const [showPopup, setShowPopup] = useState(false);

  const getMenuItems = () => {
    switch(title) {
      case 'Activity':
        return [
          { label: 'Add Activity', icon: Plus, onClick: onAddActivity }
        ];
      case 'Clients':
        return [
          { label: 'Add Client Meeting', icon: Plus, onClick: onAddClientEntry },
          { label: 'New Client Call', icon: Video, onClick: onAddClientEntry }
        ];
      case 'Projects':
        return [
          { label: 'Add Project Task', icon: Plus, onClick: onAddProjectEntry },
          { label: 'Project Review', icon: CheckSquare, onClick: onAddProjectEntry }
        ];
      case 'Tasks':
        return [
          { label: 'Add Task', icon: Plus, onClick: onAddTaskEntry },
          { label: 'Quick Task', icon: Clock, onClick: onAddTaskEntry }
        ];
      case 'Sessions':
        return [
          { label: 'Add Session', icon: Plus, onClick: onAddSession },
          { label: 'Add Planned Session', icon: Plus, onClick: onAddPlannedSession },
          { label: 'Add Plan Schedule', icon: Plus, onClick: onAddPlanSchedule },
          { label: 'Refresh Schedule', icon: ChevronRight, onClick: onRefreshSchedule },
          { label: 'Clear Schedule', icon: X, onClick: onClearSchedule }
        ];
      default:
        return [];
    }
  };

  const getColumnColor = () => {
    switch(title) {
      case 'Activity':
        return 'from-blue-50 to-blue-100 border-blue-200';
      case 'Clients':
        return 'from-emerald-50 to-emerald-100 border-emerald-200';
      case 'Projects':
        return 'from-purple-50 to-purple-100 border-purple-200';
      case 'Tasks':
        return 'from-amber-50 to-amber-100 border-amber-200';
      case 'Sessions':
        return 'from-rose-50 to-rose-100 border-rose-200';
      default:
        return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  const getIconColor = () => {
    switch(title) {
      case 'Activity':
        return 'text-blue-600';
      case 'Clients':
        return 'text-emerald-600';
      case 'Projects':
        return 'text-purple-600';
      case 'Tasks':
        return 'text-amber-600';
      case 'Sessions':
        return 'text-rose-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="border-r border-gray-100 h-full flex flex-col min-w-[240px] last:border-r-0 bg-white/50">
      <div className={`px-4 py-4 bg-gradient-to-r ${getColumnColor()} border-b border-gray-100`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-white/60 ${getIconColor()}`}>
              <IconComponent className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
              <p className="text-gray-600 text-xs mt-0.5">Manage your {title.toLowerCase()}</p>
            </div>
          </div>
          {showMoreIcon && (
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-white/60"
                onClick={() => setShowPopup(!showPopup)}
              >
                <MoreVertical className="h-4 w-4 text-gray-500" />
              </Button>
              {showPopup && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 min-w-[200px] overflow-hidden">
                  {getMenuItems().map((item, index) => (
                    <button 
                      key={item.label}
                      className="w-full px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors first:rounded-t-xl last:rounded-b-xl border-b border-gray-50 last:border-b-0"
                      onClick={() => {
                        setShowPopup(false);
                        item.onClick?.();
                      }}
                    >
                      <item.icon size={16} className="text-gray-400" />
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-2">
          {title === 'Activity' && activities.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold mb-3 text-gray-700">Submitted Activities</h3>
              <ul className="space-y-3">
                {activities.map((activity, index) => (
                  <li key={index} className="p-3 border rounded-lg shadow-sm bg-white">
                    <p className="text-xs text-gray-600"><strong>Start:</strong> {activity.startTime}</p>
                    <p className="text-xs text-gray-600"><strong>End:</strong> {activity.endTime}</p>
                    <p className="text-xs text-gray-600"><strong>Category:</strong> {activity.category}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : title === 'Clients' && clientEntries.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold mb-3 text-gray-700">Client Entries</h3>
              <ul className="space-y-3">
                {clientEntries.map((entry, index) => (
                  <li key={index} className="p-3 border rounded-lg shadow-sm bg-white">
                    <p className="text-sm font-semibold text-gray-800 mb-1">{entry.client}</p>
                    <p className="text-xs text-gray-600 mb-2">{entry.description}</p>
                    <p className="text-xs text-gray-500">{entry.startTime} - {entry.endTime}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : title === 'Projects' && projectEntries.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold mb-3 text-gray-700">Project Entries</h3>
              <ul className="space-y-3">
                {projectEntries.map((entry, index) => (
                  <li key={index} className="p-3 border rounded-lg shadow-sm bg-white">
                    <p className="text-sm font-semibold text-gray-800 mb-1">{entry.project}</p>
                    <p className="text-xs text-gray-600 mb-2">{entry.description}</p>
                    <p className="text-xs text-gray-500">{entry.startTime} - {entry.endTime}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : title === 'Tasks' && taskEntries.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold mb-3 text-gray-700">Task Entries</h3>
              <ul className="space-y-3">
                {taskEntries.map((entry, index) => (
                  <li key={index} className="p-3 border rounded-lg shadow-sm bg-white">
                    <p className="text-sm font-semibold text-gray-800 mb-1">{entry.task}</p>
                    <p className="text-xs text-gray-600 mb-2">{entry.description}</p>
                    <p className="text-xs text-gray-500">{entry.startTime} - {entry.endTime}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : title === 'Sessions' && sessions.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold mb-3 text-gray-700">Sessions</h3>
              <ul className="space-y-3">
                {sessions.map((session, index) => (
                  <li key={index} className="p-3 border rounded-lg shadow-sm bg-white">
                    <p className="text-sm font-semibold text-gray-800 mb-1">{session.type}</p>
                    <p className="text-xs text-gray-500">{session.startTime} - {session.endTime}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-center py-6 text-gray-400">
              <IconComponent className={`h-6 w-6 mx-auto mb-2 opacity-50 ${getIconColor()}`} />
              <p className="text-xs">No {title.toLowerCase()} scheduled</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TimeColumn = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  return (
    <div className="w-[70px] border-r border-gray-200 bg-gray-50 p-2 text-xs text-gray-500 sticky left-0 z-10">
      <div className="h-[49px]" /> {/* Header spacing */}
      {hours.map(hour => (
        <div 
          key={hour} 
          className="h-[80px] flex items-start pt-2"
        >
          {format(addHours(startOfDay(new Date()), hour), 'HH:mm')}
        </div>
      ))}
    </div>
  );
};

const ActivityForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
}) => {
  const [formData, setFormData] = useState<ActivityFormData>({
    startTime: '',
    endTime: '',
    category: ACTIVITY_CATEGORIES[0]
  });
  const sendDataToBackend = async (data: ActivityFormData) => {
    try {
      const response = await fetch('http://localhost:8080/api/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error('Failed to send activity');
      }

      const message = await response.text();
      console.log('Server response:', message);
    } catch (error) {
      console.error('Error sending activity:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendDataToBackend(formData); // send to Spring Boot
    onSubmit(formData); // optional callback
    onClose(); // close the form/modal
  };

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Activity</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              >
                {ACTIVITY_CATEGORIES.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                <Plus className="h-4 w-4 mr-2" />
                Add Activity
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const ProjectEntryForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: EntryFormData) => void;
}) => {
  const [formData, setFormData] = useState<EntryFormData>({
    startTime: '',
    endTime: '',
    project: PROJECTS[0],
    description: ''
  });

  // Send data to Spring Boot backend
  const sendProjectToBackend = async (data: EntryFormData) => {
    try {
      const response = await fetch('http://localhost:8080/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      if (!response.ok) throw new Error('Failed to send project entry');
  
      const message = await response.text();
      console.log('Backend response:', message);
    } catch (error) {
      console.error('Error sending project entry:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendProjectToBackend(formData); // Send to backend
    onSubmit(formData); // Update frontend state if needed
    onClose(); // Close modal
  };
  
  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FolderKanban className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Project Entry</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Project</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                required
              >
                {PROJECTS.map(project => (
                  <option key={project} value={project}>{project}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                placeholder="Describe the project task or activity..."
                required
              />
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
                <FolderKanban className="h-4 w-4 mr-2" />
                Add Project Entry
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export const ClientEntryForm = ({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (data: ClientEntryFormData) => void;
}) => {
  const [formData, setFormData] = useState<ClientEntryFormData>({
    startTime: '',
    endTime: '',
    client: CLIENTS[0],
    description: '',
  });

  // 🔥 Send data to Spring Boot backend
  const sendClientDataToBackend = async (data: ClientEntryFormData) => {
    try {
      const response = await fetch('http://localhost:8080/api/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send client entry');
      }

      const message = await response.text();
      console.log('Server response:', message);
    } catch (error) {
      console.error('Error sending client entry:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendClientDataToBackend(formData); // ⬅️ send to backend
    onSubmit(formData); // ⬅️ update frontend state if needed
    onClose(); // ⬅️ close modal
  };
  
  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Users className="h-5 w-5 text-emerald-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Client Entry</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Client</label>
              <select
                className="w-full px-3 py-2 border rounded-md"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                required
              >
                {CLIENTS.map((client) => (
                  <option key={client} value={client}>
                    {client}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="w-full px-3 py-2 border rounded-md resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                placeholder="Describe the client meeting or call..."
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" type="button" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                <Users className="h-4 w-4 mr-2" />
                Add Client Entry
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const TaskEntryForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: TaskEntryFormData) => void;
}) => {
  const [formData, setFormData] = useState<TaskEntryFormData>({
    startTime: '',
    endTime: '',
    task: TASKS[0],
    description: ''
  });

  // Send data to Spring Boot backend
  const sendTaskToBackend = async (data: TaskEntryFormData) => {
    try {
      const response = await fetch('http://localhost:8080/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      if (!response.ok) throw new Error('Failed to send task entry');
  
      const message = await response.text();
      console.log('Backend response:', message);
    } catch (error) {
      console.error('Error sending task entry:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendTaskToBackend(formData); // Send to backend
    onSubmit(formData); // Update frontend state if needed
    onClose(); // Close modal
  };

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <CheckSquare className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Task Entry</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Task</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={formData.task}
                onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                required
              >
                {TASKS.map(task => (
                  <option key={task} value={task}>{task}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                placeholder="Describe the task details..."
                required
              />
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-700">
                <CheckSquare className="h-4 w-4 mr-2" />
                Add Task Entry
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const SessionForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: SessionFormData) => void;
}) => {
  const [formData, setFormData] = useState<SessionFormData>({
    startTime: '',
    endTime: '',
    type: SESSION_TYPES[0]
  });

  // Send data to Spring Boot backend
  const sendSessionToBackend = async (data: SessionFormData): Promise<SessionFormData | null> => {
    try {
      const response = await fetch('http://localhost:8080/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      if (!response.ok) throw new Error('Failed to send session');
  
      const savedSession = await response.json(); // Expect JSON from backend
      return savedSession;
    } catch (error) {
      console.error('Error sending session:', error);
      return null;
    }
  };
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const savedSession = await sendSessionToBackend(formData);
    if (savedSession) {
      onSubmit(savedSession); // Pass the returned session data to the parent
      onClose();
    }
  };
  

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-100 rounded-lg">
                <Video className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Session</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Start Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">End Time</label>
              <input
                type="time"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Session Type</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                {SESSION_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-rose-600 hover:bg-rose-700">
                <Video className="h-4 w-4 mr-2" />
                Add Session
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const PlannedSessionForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: PlannedSessionFormData) => void;
}) => {
  const [formData, setFormData] = useState<PlannedSessionFormData>({
    startTime: '',
    endTime: '',
    type: SESSION_TYPES[0],
    title: '',
    project: PROJECTS[0],
    client: CLIENTS[0],
    task: TASKS[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 transform transition-all max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-100 rounded-lg">
                <Video className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Planned Session</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Start Time</label>
                <input
                  type="time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">End Time</label>
                <input
                  type="time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Session Type</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                {SESSION_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter session title..."
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Project</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  required
                >
                  {PROJECTS.map(project => (
                    <option key={project} value={project}>{project}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Client</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  required
                >
                  {CLIENTS.map(client => (
                    <option key={client} value={client}>{client}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Task</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.task}
                onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                required
              >
                {TASKS.map(task => (
                  <option key={task} value={task}>{task}</option>
                ))}
              </select>
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-rose-600 hover:bg-rose-700">
                <Video className="h-4 w-4 mr-2" />
                Add Planned Session
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const PlanScheduleForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: PlanScheduleFormData) => void;
}) => {
  const [formData, setFormData] = useState<PlanScheduleFormData>({
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-100 rounded-lg">
                <CalendarIcon className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Add Plan Schedule</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Schedule Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
                placeholder="Describe your schedule plan in detail..."
                required
              />
            </div>
            
            {/* Modal Actions */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-rose-600 hover:bg-rose-700">
                <CalendarIcon className="h-4 w-4 mr-2" />
                Add Plan Schedule
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

const MyCalendar = () => {
  const views = [
    { id: Views.DAY, label: 'Day' },
    { id: Views.WEEK, label: 'Week' },
    { id: Views.MONTH, label: 'Month' },
    { id: Views.MONTH, label: 'Year' },
    { id: Views.AGENDA, label: 'Custom' }
  ];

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

  // Helper function to convert time string to Date
  const timeStringToDate = (timeStr: string, baseDate: Date = new Date()) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date(baseDate);
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  // Helper function to calculate duration in minutes
  const calculateDuration = (startTime: string, endTime: string) => {
    const start = timeStringToDate(startTime);
    const end = timeStringToDate(endTime);
    return (end.getTime() - start.getTime()) / (1000 * 60);
  };

  // Convert all entries to calendar events
  const generateCalendarEvents = (): CalendarEvent[] => {
    const events: CalendarEvent[] = [];
    const today = new Date();

    // Add activities
    activities.forEach((activity) => {
      events.push({
        title: `${activity.category}\n${activity.startTime} - ${activity.endTime}`,
        start: timeStringToDate(activity.startTime, today),
        end: timeStringToDate(activity.endTime, today),
        resource: { type: 'activity', data: activity }
      });
    });

    // Add client entries
    clientEntries.forEach((client) => {
      events.push({
        title: `${client.client}\n${client.startTime} - ${client.endTime}`,
        start: timeStringToDate(client.startTime, today),
        end: timeStringToDate(client.endTime, today),
        resource: { type: 'client', data: client }
      });
    });

    // Add project entries
    projectEntries.forEach((project) => {
      events.push({
        title: `${project.project}\n${project.startTime} - ${project.endTime}`,
        start: timeStringToDate(project.startTime, today),
        end: timeStringToDate(project.endTime, today),
        resource: { type: 'project', data: project }
      });
    });

    // Add task entries
    taskEntries.forEach((task) => {
      events.push({
        title: `${task.task}\n${task.startTime} - ${task.endTime}`,
        start: timeStringToDate(task.startTime, today),
        end: timeStringToDate(task.endTime, today),
        resource: { type: 'task', data: task }
      });
    });

    // Add sessions
    sessions.forEach((session) => {
      events.push({
        title: `${session.type}\n${session.startTime} - ${session.endTime}`,
        start: timeStringToDate(session.startTime, today),
        end: timeStringToDate(session.endTime, today),
        resource: { type: 'session', data: session }
      });
    });

    return events;
  };

  // Calculate daily statistics
  const calculateDailyStats = () => {
    const totalMinutes = {
      work: 0,
      focus: 0,
      meetings: 0,
      breaks: 0,
      other: 0
    };

    const clientStats: { [key: string]: number } = {};
    const projectStats: { [key: string]: number } = {};
    const taskStats: { [key: string]: number } = {};
    const categoryStats: { [key: string]: number } = {};

    // Calculate activity stats
    activities.forEach((activity) => {
      const duration = calculateDuration(activity.startTime, activity.endTime);
      categoryStats[activity.category] = (categoryStats[activity.category] || 0) + duration;
      
      // Categorize activities
      if (['Coding', 'Work', 'Study', 'Design', 'Testing', 'Research'].includes(activity.category)) {
        totalMinutes.work += duration;
        if (activity.category === 'Coding') totalMinutes.focus += duration;
      } else if (['Meeting'].includes(activity.category)) {
        totalMinutes.meetings += duration;
      } else if (['Break'].includes(activity.category)) {
        totalMinutes.breaks += duration;
      } else {
        totalMinutes.other += duration;
      }
    });

    // Calculate client stats
    clientEntries.forEach((client) => {
      const duration = calculateDuration(client.startTime, client.endTime);
      clientStats[client.client] = (clientStats[client.client] || 0) + duration;
      totalMinutes.work += duration;
    });

    // Calculate project stats
    projectEntries.forEach((project) => {
      const duration = calculateDuration(project.startTime, project.endTime);
      projectStats[project.project] = (projectStats[project.project] || 0) + duration;
      totalMinutes.focus += duration;
    });

    // Calculate task stats
    taskEntries.forEach((task) => {
      const duration = calculateDuration(task.startTime, task.endTime);
      taskStats[task.task] = (taskStats[task.task] || 0) + duration;
      totalMinutes.work += duration;
    });

    // Calculate session stats
    sessions.forEach((session) => {
      const duration = calculateDuration(session.startTime, session.endTime);
      if (session.type === 'Meeting') {
        totalMinutes.meetings += duration;
      } else if (session.type === 'Break') {
        totalMinutes.breaks += duration;
      } else {
        totalMinutes.other += duration;
      }
    });

    return {
      totalMinutes,
      clientStats,
      projectStats,
      taskStats,
      categoryStats
    };
  };

  // Format minutes to hours and minutes
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (hours > 0) {
      return `${hours} hr ${mins > 0 ? `${mins} min` : ''}`.trim();
    }
    return `${mins} min`;
  };

  // Get top entries with percentages
  const getTopEntries = (stats: { [key: string]: number }, limit: number = 3) => {
    const total = Object.values(stats).reduce((sum, val) => sum + val, 0);
    return Object.entries(stats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([name, minutes]) => ({
        name,
        minutes,
        percentage: total > 0 ? Math.round((minutes / total) * 100) : 0
      }));
  };

  const events = generateCalendarEvents();
  const dailyStats = calculateDailyStats();

  const calendarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch data from backend on component mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/projects');
        if (response.ok) {
          const data = await response.json();
          setProjectEntries(data);
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      }
    };

    const fetchActivities = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/activities');
        if (response.ok) {
          const data = await response.json();
          setActivities(data);
        }
      } catch (error) {
        console.error('Failed to fetch activities:', error);
      }
    };

    const fetchClients = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/clients');
        if (response.ok) {
          const data = await response.json();
          setClientEntries(data);
        }
      } catch (error) {
        console.error('Failed to fetch clients:', error);
      }
    };

    const fetchTasks = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/tasks');
        if (response.ok) {
          const data = await response.json();
          setTaskEntries(data);
        }
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      }
    };

    const fetchSessions = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/sessions');
        if (response.ok) {
          const data = await response.json();
          setSessions(data);
        }
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      }
    };

    // Fetch all data
    fetchProjects();
    fetchActivities();
    fetchClients();
    fetchTasks();
    fetchSessions();
  }, []);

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

  // Form submission handlers
  const handleActivitySubmit = (data: ActivityFormData) => {
    console.log('Activity submitted:', data);
    setActivities(prev => [...prev, data]);
    // Show success message
    alert(`Activity "${data.category}" added successfully for ${data.startTime} - ${data.endTime}`);
  };

  const handleProjectSubmit = (data: EntryFormData) => {
    console.log('Project entry submitted:', data);
    // Add to local state immediately for instant feedback
    setProjectEntries(prev => [...prev, data]);
    alert(`Project "${data.project}" added successfully for ${data.startTime} - ${data.endTime}`);
  };

  const handleClientSubmit = (data: ClientEntryFormData) => {
    console.log('Client entry submitted:', data);
    setClientEntries((prev: ClientEntryFormData[]) => [...prev, data]);
    alert(`Client "${data.client}" meeting added successfully for ${data.startTime} - ${data.endTime}`);
  };

  const handleTaskSubmit = (data: TaskEntryFormData) => {
    console.log('Task entry submitted:', data);
    // Add to local state immediately for instant feedback
    setTaskEntries(prev => [...prev, data]);
    alert(`Task "${data.task}" added successfully for ${data.startTime} - ${data.endTime}`);
  };

  const handleSessionSubmit = (data: SessionFormData) => {
    console.log('Session submitted:', data);
    // Add to local state immediately for instant feedback
    setSessions(prev => [...prev, data]);
    alert(`Session "${data.type}" added successfully for ${data.startTime} - ${data.endTime}`);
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
                fontWeight: '500'
              }
            };
          }}
        />
      </div>
    );
  };

  const renderActiveTabContent = () => {
    const commonProps = {
      showMoreIcon: true,
      onAddActivity: () => setShowActivityForm(true),
      onAddProjectEntry: () => setShowProjectForm(true),
      onAddClientEntry: () => setShowClientForm(true),
      onAddTaskEntry: () => setShowTaskForm(true),
      onAddSession: () => setShowSessionForm(true),
      onAddPlannedSession: () => setShowPlannedSessionForm(true),
      onAddPlanSchedule: () => setShowPlanScheduleForm(true),
      onRefreshSchedule: handleRefreshSchedule,
      onClearSchedule: handleClearSchedule,
    };

    switch (activeTab) {
      case 'Activity':
        return <DayColumn title="Activity" icon={Activity} activities={activities} {...commonProps} />;
      case 'Clients':
        return <DayColumn title="Clients" icon={Users} clientEntries={clientEntries} {...commonProps} />;
      case 'Projects':
        return <DayColumn title="Projects" icon={FolderKanban} projectEntries={projectEntries} {...commonProps} />;
      case 'Tasks':
        return <DayColumn title="Tasks" icon={CheckSquare} taskEntries={taskEntries} {...commonProps} />;
      case 'Sessions':
        return <DayColumn title="Sessions" icon={Video} sessions={sessions} {...commonProps} />;
      default:
        return <DayColumn title="Activity" icon={Activity} activities={activities} {...commonProps} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Top Header with Navigation */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Navigation */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm"
                className="h-9 w-9 p-0 hover:bg-gray-100"
                onClick={() => handleNavigate('PREV')}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="h-9 w-9 p-0 hover:bg-gray-100"
                onClick={() => handleNavigate('NEXT')}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                {format(date, "EEEE, MMMM d, yyyy")}
              </h1>
            </div>
          </div>

          {/* Right side - View Controls */}
          <div className="flex items-center gap-2">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              {views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedView(v.id)}
                  className={`
                    px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                    ${selectedView === v.id 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                    }
                  `}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Productivity Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1">
          {productivityTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg border-b-2 transition-all duration-200
                  ${isActive 
                    ? `${getTabColor(tab.color, true)} border-current` 
                    : `${getTabColor(tab.color, false)} border-transparent hover:border-gray-200`
                  }
                `}
              >
                <IconComponent className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex" ref={containerRef}>
        {/* Calendar Section */}
        <div className="flex-1 p-4">
          <div className="h-full bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-white border-b border-gray-200 px-4 py-2">
              <h2 className="text-sm font-medium text-gray-900">Calendar</h2>
            </div>
            <div className="h-full p-4">
              {renderCalendarContent()}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Active Tab Content */}
        <div className="w-80 border-l border-gray-200">
          {renderActiveTabContent()}
        </div>

        {/* Right Sidebar - Daily Summary */}
        <div className="w-80 p-4 border-l border-gray-200 bg-gray-50">
          <div className="space-y-4">
            {/* Daily Summary */}
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Daily Summary - Today</h3>
              
              {/* Work Hours */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Work Hours</div>
                <div className="text-lg font-bold text-gray-900">
                  {formatDuration(dailyStats.totalMinutes.work)}
                </div>
              </div>

              {/* Breakdown */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">Breakdown</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Focus</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formatDuration(dailyStats.totalMinutes.focus)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Meetings</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formatDuration(dailyStats.totalMinutes.meetings)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Breaks</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formatDuration(dailyStats.totalMinutes.breaks)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Other</span>
                    <span className="text-sm font-medium text-gray-900">
                      {formatDuration(dailyStats.totalMinutes.other)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Top Clients */}
              {Object.keys(dailyStats.clientStats).length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">Top Clients</div>
                  <div className="space-y-2">
                    {getTopEntries(dailyStats.clientStats).map((client, index) => (
                      <div key={client.name} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-emerald-600">{client.percentage}%</span>
                          <span className="text-sm text-gray-700">{client.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {formatDuration(client.minutes)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top Projects */}
              {Object.keys(dailyStats.projectStats).length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">Top Projects</div>
                  <div className="space-y-2">
                    {getTopEntries(dailyStats.projectStats).map((project, index) => (
                      <div key={project.name} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-purple-600">{project.percentage}%</span>
                          <span className="text-sm text-gray-700">{project.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {formatDuration(project.minutes)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top Tasks */}
              {Object.keys(dailyStats.taskStats).length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">Top Tasks</div>
                  <div className="space-y-2">
                    {getTopEntries(dailyStats.taskStats).map((task, index) => (
                      <div key={task.name} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-amber-600">{task.percentage}%</span>
                          <span className="text-sm text-gray-700">{task.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {formatDuration(task.minutes)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top Categories */}
              {Object.keys(dailyStats.categoryStats).length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">Top Categories</div>
                  <div className="space-y-2">
                    {getTopEntries(dailyStats.categoryStats).map((category, index) => (
                      <div key={category.name} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-blue-600">{category.percentage}%</span>
                          <span className="text-sm text-gray-700">{category.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {formatDuration(category.minutes)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(dailyStats.categoryStats).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No tracked time for this day.</p>
              )}

              {/* Update Notice */}
              {Object.keys(dailyStats.categoryStats).length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-700">
                    We are currently updating your categories. 
                    <button className="text-blue-600 underline ml-1">Click here to view details.</button>
                  </p>
                </div>
              )}
            </div>

            {/* Tracking Status */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">TRACKING STATUS</div>
                  <div className="text-sm font-medium text-gray-900 mt-1">Paused</div>
                </div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Play className="h-4 w-4 mr-2" />
                Start Session
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  switch(activeTab) {
                    case 'Activity':
                      setShowActivityForm(true);
                      break;
                    case 'Projects':
                      setShowProjectForm(true);
                      break;
                    case 'Clients':
                      setShowClientForm(true);
                      break;
                    case 'Tasks':
                      setShowTaskForm(true);
                      break;
                    case 'Sessions':
                      setShowSessionForm(true);
                      break;
                    default:
                      setShowActivityForm(true);
                  }
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add {activeTab}
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="h-4 w-4 mr-2" />
                Quick Timer
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Silence
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Modals */}
      {showActivityForm && (
        <ActivityForm 
          onClose={() => setShowActivityForm(false)} 
          onSubmit={handleActivitySubmit}
        />
      )}
      
      {showProjectForm && (
        <ProjectEntryForm 
          onClose={() => setShowProjectForm(false)} 
          onSubmit={handleProjectSubmit}
        />
      )}
      
      {showClientForm && (
        <ClientEntryForm 
          onClose={() => setShowClientForm(false)} 
          onSubmit={handleClientSubmit}
        />
      )}
      
      {showTaskForm && (
        <TaskEntryForm 
          onClose={() => setShowTaskForm(false)} 
          onSubmit={handleTaskSubmit}
        />
      )}
      
      {showSessionForm && (
        <SessionForm 
          onClose={() => setShowSessionForm(false)} 
          onSubmit={handleSessionSubmit}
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

export default MyCalendar;
