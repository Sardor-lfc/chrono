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
  X 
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
    <div className="border-r border-gray-200 h-full flex flex-col min-w-[250px] last:border-r-0">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 font-semibold text-gray-900 text-sm flex items-center justify-between">
        {title}
        {showMoreIcon && (
          <div className="relative">
            <MoreVertical 
              className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity" 
              size={18}
              onClick={() => setShowPopup(!showPopup)}
            />
            {showPopup && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[160px]">
                {getMenuItems().map((item, index) => (
                  <div 
                    key={item.label}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer first:rounded-t-lg last:rounded-b-lg"
                    onClick={() => {
                      setShowPopup(false);
                      item.onClick?.();
                    }}
                  >
                    <item.icon size={16} />
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto relative">
        {/* Content will be added here */}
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
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-2xl z-50 w-[400px]">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold text-gray-900">Add Activity</h2>
          <button onClick={onClose} className="bg-transparent border-none cursor-pointer">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Start Time</label>
            <input
              type="time"
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">End Time</label>
            <input
              type="time"
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <select
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              {ACTIVITY_CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button 
              variant="outline" 
              type="button"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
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
      title: 'Event Title',
      start: new Date(2024, 2, 20, 10, 0),
      end: new Date(2024, 2, 20, 11, 0),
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
  const [showProjectEntryForm, setShowProjectEntryForm] = useState(false);
  const [showClientEntryForm, setShowClientEntryForm] = useState(false);
  const [showTaskEntryForm, setShowTaskEntryForm] = useState(false);
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [showPlannedSessionForm, setShowPlannedSessionForm] = useState(false);
  const [showPlanScheduleForm, setShowPlanScheduleForm] = useState(false);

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

  const handleMouseMove = useCallback((e: Event) => {
    if (!calendarRef.current || !containerRef.current) return;
    const mouseEvent = e as MouseEvent;

    const calendar = calendarRef.current;
    const timeContent = calendar.querySelector('.rbc-time-content');
    if (!timeContent) return;

    const rect = timeContent.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    
    // Calculate relative position within the calendar
    const relativeY = mouseEvent.clientY - rect.top;
    const totalHeight = rect.height;
    const totalMinutes = (relativeY / totalHeight) * (24 * 60);
    
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);
    
    const time = format(
      set(new Date(), { hours, minutes, seconds: 0, milliseconds: 0 }),
      'HH:mm'
    );

    // Check if mouse is within the calendar content area
    if (relativeY >= 0 && relativeY <= rect.height) {
      setTimeIndicator({
        top: mouseEvent.clientY,
        left: containerRect.left,
        time,
        visible: true
      });
    } else {
      setTimeIndicator(prev => ({ ...prev, visible: false }));
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTimeIndicator(prev => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    // Initial application
    const timer = setTimeout(addTimeDataAttributes, 100);

    // Add event listener for calendar updates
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

  useEffect(() => {
    const calendar = calendarRef.current?.querySelector('.rbc-time-content');
    if (calendar) {
      calendar.addEventListener('mousemove', handleMouseMove);
      calendar.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        calendar.removeEventListener('mousemove', handleMouseMove);
        calendar.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [handleMouseMove, handleMouseLeave]);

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

  const handleAddProjectEntry = (data: EntryFormData) => {
    console.log('New project entry:', data);
  };

  const handleAddClientEntry = (data: ClientEntryFormData) => {
    console.log('New client entry:', data);
  };

  const handleAddTaskEntry = (data: TaskEntryFormData) => {
    console.log('New task entry:', data);
  };

  const handleAddSession = (data: SessionFormData) => {
    console.log('New session:', data);
  };

  const handleAddPlannedSession = (data: PlannedSessionFormData) => {
    console.log('New planned session:', data);
  };

  const handleAddPlanSchedule = (data: PlanScheduleFormData) => {
    console.log('New plan schedule:', data);
  };

  const handleRefreshSchedule = () => {
    console.log('Refreshing schedule');
  };

  const handleClearSchedule = () => {
    console.log('Clearing schedule');
  };

  const renderCalendarContent = () => {
    return (
      <div className="w-full h-full font-inherit relative" ref={calendarRef}>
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
        />
        {selectedView === Views.DAY && timeIndicator.visible && (
          <>
            <div 
              className="absolute right-full transform -translate-y-1/2 bg-white text-gray-700 px-2 py-1 rounded text-xs font-medium pointer-events-none whitespace-nowrap shadow-sm z-50"
              style={{ top: timeIndicator.top }}
            >
              {timeIndicator.time}
            </div>
            <div 
              className="absolute left-0 right-0 h-0.5 bg-blue-500 transform -translate-y-1/2 pointer-events-none z-40"
              style={{ top: timeIndicator.top }}
            />
          </>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your schedule and events in one place
          </p>
        </div>

        <Card className="backdrop-blur-sm bg-white/90 shadow-xl rounded-xl border-0">
          <CardContent className="p-0">
            <div className="flex flex-col">
              {/* Calendar Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 p-6">
                {/* Left side - Navigation */}
                <div className="flex items-center space-x-6 mb-4 sm:mb-0">
                  <Button 
                    variant="outline" 
                    className="bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-900 transition-colors"
                    onClick={() => handleNavigate('TODAY')}
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Today
                  </Button>
                  <div className="flex items-center space-x-3">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="bg-white hover:bg-gray-50 border-gray-200"
                      onClick={() => handleNavigate('PREV')}
                    >
                      <ChevronLeft className="h-4 w-4 text-gray-600" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      className="bg-white hover:bg-gray-50 border-gray-200"
                      onClick={() => handleNavigate('NEXT')}
                    >
                      <ChevronRight className="h-4 w-4 text-gray-600" />
                    </Button>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-semibold text-gray-900">{format(date, "MMMM yyyy")}</span>
                    <span className="text-sm text-gray-500">Week {format(date, "w")}</span>
                  </div>
                </div>

                {/* Right side - View Tabs */}
                <div className="inline-flex p-1 bg-gray-100/80 rounded-lg">
                  {views.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedView(v.id)}
                      className={`
                        px-4 py-2 text-sm font-medium rounded-md transition-all duration-200
                        ${selectedView === v.id 
                          ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-900/5' 
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }
                      `}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calendar Content */}
              <div className="p-6 bg-white rounded-b-xl">
                <div className="h-[700px]" ref={containerRef}>
                  {selectedView === Views.DAY ? (
                    <div className="relative grid grid-cols-[repeat(4,minmax(250px,1fr))] h-full border border-gray-200 rounded-lg overflow-hidden overflow-x-auto">
                      <div className="h-full relative border-r border-gray-200 min-w-[250px]">
                        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 font-semibold text-gray-900 text-sm">Calendar</div>
                        <div className="flex-1 overflow-y-auto relative">
                          {renderCalendarContent()}
                        </div>
                      </div>
                      <DayColumn 
                        title="Activity" 
                        showMoreIcon={true} 
                        onAddActivity={() => setShowActivityForm(true)}
                      />
                      <DayColumn 
                        title="Entries" 
                        showMoreIcon={true}
                        onAddProjectEntry={() => setShowProjectEntryForm(true)}
                        onAddClientEntry={() => setShowClientEntryForm(true)}
                        onAddTaskEntry={() => setShowTaskEntryForm(true)}
                      />
                      <DayColumn 
                        title="Sessions" 
                        showMoreIcon={true}
                        onAddSession={() => setShowSessionForm(true)}
                        onAddPlannedSession={() => setShowPlannedSessionForm(true)}
                        onAddPlanSchedule={() => setShowPlanScheduleForm(true)}
                        onRefreshSchedule={handleRefreshSchedule}
                        onClearSchedule={handleClearSchedule}
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full font-inherit relative" ref={calendarRef}>
                      {renderCalendarContent()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {showActivityForm && (
        <ActivityForm
          onClose={() => setShowActivityForm(false)}
          onSubmit={handleAddActivity}
        />
      )}
      {showProjectEntryForm && (
        <ProjectEntryForm
          onClose={() => setShowProjectEntryForm(false)}
          onSubmit={handleAddProjectEntry}
        />
      )}
      {showClientEntryForm && (
        <ClientEntryForm
          onClose={() => setShowClientEntryForm(false)}
          onSubmit={handleAddClientEntry}
        />
      )}
      {showTaskEntryForm && (
        <TaskEntryForm
          onClose={() => setShowTaskEntryForm(false)}
          onSubmit={handleAddTaskEntry}
        />
      )}
      {showSessionForm && (
        <SessionForm
          onClose={() => setShowSessionForm(false)}
          onSubmit={handleAddSession}
        />
      )}
      {showPlannedSessionForm && (
        <PlannedSessionForm
          onClose={() => setShowPlannedSessionForm(false)}
          onSubmit={handleAddPlannedSession}
        />
      )}
      {showPlanScheduleForm && (
        <PlanScheduleForm
          onClose={() => setShowPlanScheduleForm(false)}
          onSubmit={handleAddPlanSchedule}
        />
      )}
    </div>
  );
};

export default MyCalendar;
