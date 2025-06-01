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
  Filter
} from "lucide-react";
import { localizer } from "@/lib/localizer";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/app/globals.css";

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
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
  showMoreIcon?: boolean;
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
  "Work",
  "Study",
  "Exercise",
  "Meeting",
  "Personal",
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
  showMoreIcon = false, 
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
      case 'Entries':
        return [
          { label: 'Add Project Entry', icon: Plus, onClick: onAddProjectEntry },
          { label: 'Add Client Entry', icon: Plus, onClick: onAddClientEntry },
          { label: 'Add Task Entry', icon: Plus, onClick: onAddTaskEntry }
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

  return (
    <div className="border-r border-gray-100 h-full flex flex-col min-w-[280px] last:border-r-0 bg-white/50">
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
            <p className="text-gray-500 text-sm mt-0.5">Manage your {title.toLowerCase()}</p>
          </div>
          {showMoreIcon && (
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-gray-100"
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
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          <div className="text-center py-8 text-gray-400">
            <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No {title.toLowerCase()} scheduled</p>
          </div>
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl z-50 w-[420px] border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Add Activity</h2>
            <p className="text-gray-500 text-sm mt-1">Schedule a new activity</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X size={18} />
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Start Time</label>
            <input
              type="time"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">End Time</label>
            <input
              type="time"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <select
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              {ACTIVITY_CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 rounded-xl">
              Add Activity
            </Button>
          </div>
        </form>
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Project Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Start Time</label>
            <input
              type="time"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">End Time</label>
            <input
              type="time"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Project</label>
            <select
              className="select"
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              required
            >
              {PROJECTS.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Description</label>
            <textarea
              className="input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Entry
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

const ClientEntryForm = ({ onClose, onSubmit }: { 
  onClose: () => void;
  onSubmit: (data: ClientEntryFormData) => void;
}) => {
  const [formData, setFormData] = useState<ClientEntryFormData>({
    startTime: '',
    endTime: '',
    client: CLIENTS[0],
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Client Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Start Time</label>
            <input
              type="time"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">End Time</label>
            <input
              type="time"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Client</label>
            <select
              className="select"
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              required
            >
              {CLIENTS.map(client => (
                <option key={client} value={client}>{client}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Description</label>
            <textarea
              className="input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Entry
            </Button>
          </div>
        </form>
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Task Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Start Time</label>
            <input
              type="time"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">End Time</label>
            <input
              type="time"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Task</label>
            <select
              className="select"
              value={formData.task}
              onChange={(e) => setFormData({ ...formData, task: e.target.value })}
              required
            >
              {TASKS.map(task => (
                <option key={task} value={task}>{task}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Description</label>
            <textarea
              className="input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Entry
            </Button>
          </div>
        </form>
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <>
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Session</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Start Time</label>
            <input
              type="time"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">End Time</label>
            <input
              type="time"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Type</label>
            <select
              className="select"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              {SESSION_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Session
            </Button>
          </div>
        </form>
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
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Planned Session</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Start Time</label>
            <input
              type="time"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">End Time</label>
            <input
              type="time"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Type</label>
            <select
              className="select"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              {SESSION_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Title</label>
            <input
              type="text"
              className="input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className="formGroup">
            <label className="label">Project</label>
            <select
              className="select"
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              required
            >
              {PROJECTS.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Client</label>
            <select
              className="select"
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              required
            >
              {CLIENTS.map(client => (
                <option key={client} value={client}>{client}</option>
              ))}
            </select>
          </div>
          <div className="formGroup">
            <label className="label">Task</label>
            <select
              className="select"
              value={formData.task}
              onChange={(e) => setFormData({ ...formData, task: e.target.value })}
              required
            >
              {TASKS.map(task => (
                <option key={task} value={task}>{task}</option>
              ))}
            </select>
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Planned Session
            </Button>
          </div>
        </form>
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
      <div className="modalOverlay" onClick={onClose} />
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Plan Schedule</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="formGroup">
            <label className="label">Description</label>
            <textarea
              className="input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className="buttonGroup">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Plan Schedule
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

const MyCalendar = () => {
  const views = [
    { id: Views.DAY, label: 'Day' },
    { id: Views.WEEK, label: 'Week' },
    { id: Views.MONTH, label: 'Month' },
    { id: Views.AGENDA, label: 'Agenda' }
  ];

  const [selectedView, setSelectedView] = useState<View>(Views.DAY);
  const [date, setDate] = useState(new Date());
  
  const events = [
    {
      title: 'Team Meeting',
      start: new Date(2024, 2, 20, 10, 0),
      end: new Date(2024, 2, 20, 11, 0),
    },
    {
      title: 'Project Review',
      start: new Date(2024, 2, 20, 14, 0),
      end: new Date(2024, 2, 20, 15, 30),
    }
  ];

  const [timeIndicator, setTimeIndicator] = useState<TimeIndicator>({
    top: 0,
    left: 0,
    time: '',
    visible: false
  });
  const calendarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showActivityForm, setShowActivityForm] = useState(false);

  const addTimeDataAttributes = useCallback(() => {
    const timeSlots = document.querySelectorAll('.rbc-timeslot-group');
    timeSlots.forEach((group, index) => {
      const slots = group.querySelectorAll('.rbc-time-slot');
      const startTime = addMinutes(startOfDay(date), index * 30);
      
      slots.forEach((slot, slotIndex) => {
        const slotTime = addMinutes(startTime, slotIndex * 15);
        const timeString = format(slotTime, 'HH:mm');
        slot.setAttribute('data-time', timeString);
      });
    });
  }, [date]);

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

  const handleAddActivity = (data: ActivityFormData) => {
    console.log('New activity:', data);
  };

  const renderCalendarContent = () => {
    return (
      <div className="w-full h-full relative rounded-xl overflow-hidden" ref={calendarRef}>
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
          className="modern-calendar"
        />
        {selectedView === Views.DAY && timeIndicator.visible && (
          <>
            <div 
              className="absolute right-full transform -translate-y-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium pointer-events-none whitespace-nowrap shadow-lg z-50"
              style={{ top: timeIndicator.top }}
            >
              {timeIndicator.time}
            </div>
            <div 
              className="absolute left-0 right-0 h-0.5 bg-blue-500 transform -translate-y-1/2 pointer-events-none z-40 shadow-sm"
              style={{ top: timeIndicator.top }}
            />
          </>
        )}
      </div>
    );
  };

  useEffect(() => {
    const timer = setTimeout(addTimeDataAttributes, 100);
    const calendar = document.querySelector('.rbc-calendar');
    if (calendar) {
      const observer = new MutationObserver(addTimeDataAttributes);
      observer.observe(calendar, { 
        childList: true, 
        subtree: true 
      });
      return () => {
        clearTimeout(timer);
        observer.disconnect();
      };
    }
    return () => clearTimeout(timer);
  }, [date, selectedView, addTimeDataAttributes]);

  return (
    <div className="h-full flex flex-col">
      {/* Modern Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Navigation Controls */}
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white/80 hover:bg-white border-gray-200 text-gray-700 hover:text-gray-900 rounded-xl"
              onClick={() => handleNavigate('TODAY')}
            >
              <CalendarIcon className="h-4 w-4 mr-2" />
              Today
            </Button>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                className="h-9 w-9 p-0 bg-white/80 hover:bg-white border-gray-200 rounded-xl"
                onClick={() => handleNavigate('PREV')}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="h-9 w-9 p-0 bg-white/80 hover:bg-white border-gray-200 rounded-xl"
                onClick={() => handleNavigate('NEXT')}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-semibold text-gray-900">
                {format(date, "MMMM yyyy")}
              </span>
              <span className="text-sm text-gray-500">
                {format(date, "EEEE, MMMM do")}
              </span>
            </div>
          </div>

          {/* View Tabs */}
          <div className="flex items-center gap-2">
            <div className="bg-gray-100/80 rounded-xl p-1 flex">
              {views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedView(v.id)}
                  className={`
                    px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                    ${selectedView === v.id 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }
                  `}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="ml-2 bg-white/80 hover:bg-white border-gray-200 rounded-xl"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="flex-1 p-6" ref={containerRef}>
        <div className="h-full bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm border border-white/40 overflow-hidden">
          {selectedView === Views.DAY ? (
            <div className="h-full flex">
              <div className="flex-1 min-w-0">
                <div className="h-full p-4">
                  {renderCalendarContent()}
                </div>
              </div>
              <div className="w-[280px] border-l border-gray-100">
                <DayColumn 
                  title="Activity" 
                  showMoreIcon={true} 
                  onAddActivity={() => setShowActivityForm(true)}
                />
              </div>
            </div>
          ) : (
            <div className="h-full p-4">
              {renderCalendarContent()}
            </div>
          )}
        </div>
      </div>

      {showActivityForm && (
        <ActivityForm
          onClose={() => setShowActivityForm(false)}
          onSubmit={handleAddActivity}
        />
      )}
    </div>
  );
};

export default MyCalendar;
