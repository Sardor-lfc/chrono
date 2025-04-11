"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Calendar as BigCalendar, Views } from "react-big-calendar";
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
import styles from "./Calendar.module.css";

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
    <div className={styles.column}>
      <div className={styles.columnHeader}>
        {title}
        {showMoreIcon && (
          <div style={{ position: 'relative' }}>
            <MoreVertical 
              className={styles.columnHeaderIcon} 
              size={18}
              onClick={() => setShowPopup(!showPopup)}
            />
            {showPopup && (
              <div className={styles.popup}>
                {getMenuItems().map((item, index) => (
                  <div 
                    key={item.label}
                    className={styles.popupItem}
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
      <div className={styles.columnContent}>
        {/* Content will be added here */}
      </div>
    </div>
  );
};

const TimeColumn = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  return (
    <div className={styles.timeColumn}>
      <div style={{ height: '49px' }} /> {/* Header spacing */}
      {hours.map(hour => (
        <div 
          key={hour} 
          style={{ 
            height: '80px',
            display: 'flex',
            alignItems: 'start',
            paddingTop: '8px'
          }}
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Activity</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Category</label>
            <select
              className={styles.select}
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              {ACTIVITY_CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Project Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Project</label>
            <select
              className={styles.select}
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              required
            >
              {PROJECTS.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.input}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Client Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Client</label>
            <select
              className={styles.select}
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              required
            >
              {CLIENTS.map(client => (
                <option key={client} value={client}>{client}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.input}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Task Entry</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Task</label>
            <select
              className={styles.select}
              value={formData.task}
              onChange={(e) => setFormData({ ...formData, task: e.target.value })}
              required
            >
              {TASKS.map(task => (
                <option key={task} value={task}>{task}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.input}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Session</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Type</label>
            <select
              className={styles.select}
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              {SESSION_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Planned Session</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Start Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>End Time</label>
            <input
              type="time"
              className={styles.input}
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Type</label>
            <select
              className={styles.select}
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              {SESSION_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Title</label>
            <input
              type="text"
              className={styles.input}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Project</label>
            <select
              className={styles.select}
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              required
            >
              {PROJECTS.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Client</label>
            <select
              className={styles.select}
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              required
            >
              {CLIENTS.map(client => (
                <option key={client} value={client}>{client}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Task</label>
            <select
              className={styles.select}
              value={formData.task}
              onChange={(e) => setFormData({ ...formData, task: e.target.value })}
              required
            >
              {TASKS.map(task => (
                <option key={task} value={task}>{task}</option>
              ))}
            </select>
          </div>
          <div className={styles.buttonGroup}>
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
      <div className={styles.modalOverlay} onClick={onClose} />
      <div className={styles.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>Add Plan Schedule</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.input}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className={styles.buttonGroup}>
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
    { id: 'day', label: 'Day' },
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'year', label: 'Year' }
  ];

  const [selectedView, setSelectedView] = useState('day');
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
                  {selectedView === 'day' ? (
                    <div className={styles.dayViewContainer}>
                      <div className={styles.calendarSection}>
                        <div className={styles.columnHeader}>Calendar</div>
                        <div className={styles.columnContent}>
                          <div className={styles.calendar} ref={calendarRef}>
                            <BigCalendar
                              localizer={localizer}
                              events={events}
                              startAccessor="start"
                              endAccessor="end"
                              view={Views.DAY}
                              views={[Views.DAY]}
                              date={date}
                              onNavigate={(newDate: Date) => setDate(newDate)}
                              step={15}
                              timeslots={4}
                              toolbar={false}
                            />
                            {timeIndicator.visible && (
                              <>
                                <div 
                                  className={styles.timeIndicator}
                                  style={{ top: timeIndicator.top }}
                                >
                                  {timeIndicator.time}
                                </div>
                                <div 
                                  className={styles.timeIndicatorLine}
                                  style={{ top: timeIndicator.top }}
                                />
                              </>
                            )}
                          </div>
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
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <h3 className="text-2xl font-semibold text-gray-900">
                          {views.find(v => v.id === selectedView)?.label} View
                        </h3>
                        <p className="mt-2 text-gray-500">
                          This view is coming soon
                        </p>
                      </div>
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
