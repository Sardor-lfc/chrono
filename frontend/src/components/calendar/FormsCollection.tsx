"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  X,
  Plus,
  Activity,
  FolderKanban,
  Users,
  CheckSquare,
  Video,
  CalendarIcon
} from "lucide-react";
import { 
  ActivityFormData, 
  EntryFormData, 
  ClientEntryFormData, 
  TaskEntryFormData, 
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData
} from "@/types/calendar-types";
import { 
  ACTIVITY_CATEGORIES, 
  PROJECTS, 
  CLIENTS, 
  TASKS, 
  SESSION_TYPES
} from "@/lib/calendar/constants";

// Activity Form Component
export const ActivityForm = ({ onClose, onSubmit, editingActivity }: { 
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
  editingActivity?: ActivityFormData | null;
}) => {
  const [formData, setFormData] = useState<ActivityFormData>({
    startTime: editingActivity?.startTime || '',
    endTime: editingActivity?.endTime || '',
    category: editingActivity?.category || ACTIVITY_CATEGORIES[0]
  });

  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      onSubmit(data);
      onClose();
    } catch (error) {
      console.error('Error submitting activity:', error);
    }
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
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingActivity ? 'Edit Activity' : 'Add Activity'}
              </h2>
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

          <form onSubmit={(e) => { e.preventDefault(); handleActivitySubmit(formData); }} className="space-y-4">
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
              <label className="text-sm font-medium text-gray-700">What are you going to do?</label>
              
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                value={formData.category}
              >
                <option value="">Select a category</option>
                {ACTIVITY_CATEGORIES.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a custom activity below</div>

              <input
                type="text"
                placeholder="Custom activity (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
            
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
                {editingActivity ? 'Update Activity' : 'Add Activity'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

// Project Entry Form Component
export const ProjectEntryForm = ({ onClose, onSubmit, editingProject }: { 
  onClose: () => void;
  onSubmit: (data: EntryFormData) => void;
  editingProject?: EntryFormData | null;
}) => {
  const [formData, setFormData] = useState<EntryFormData>({
    startTime: editingProject?.startTime || '',
    endTime: editingProject?.endTime || '',
    project: editingProject?.project || PROJECTS[0],
    description: editingProject?.description || ''
  });

  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      console.log('Project form submission:', data);
      onSubmit(data); // Let parent handle backend calls
      onClose();
    } catch (error) {
      console.error('Error submitting project:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleProjectSubmit(formData);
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
              <div className="p-2 bg-purple-100 rounded-lg">
                <FolderKanban className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingProject ? 'Edit Project Entry' : 'Add Project Entry'}
              </h2>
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
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              >
                <option value="">Select a project</option>
                {PROJECTS.map((project) => (
                  <option key={project} value={project}>
                    {project}
                  </option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a custom project name below</div>

              <input
                type="text"
                placeholder="Custom project name (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              />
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
                {editingProject ? 'Update Project Entry' : 'Add Project Entry'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

// Client Entry Form Component
export const ClientEntryForm = ({
  onClose,
  onSubmit,
  editingClient,
}: {
  onClose: () => void;
  onSubmit: (data: ClientEntryFormData) => void;
  editingClient?: ClientEntryFormData | null;
}) => {
  const [availableClients, setAvailableClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<ClientEntryFormData>({
    startTime: editingClient?.startTime || '',
    endTime: editingClient?.endTime || '',
    client: editingClient?.client || '',
    description: editingClient?.description || '',
  });

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients`);
        if (response.ok) {
          const clients = await response.json();
          const clientNames = [...new Set(clients.map((client: any) => client.clientName))].filter(Boolean) as string[];
          setAvailableClients(clientNames);
        } else {
          // Fallback to constants
          setAvailableClients(CLIENTS);
        }
      } catch (error) {
        console.error('Error fetching clients:', error);
        // Fallback to constants
        setAvailableClients(CLIENTS);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const handleClientSubmit = async (data: ClientEntryFormData) => {
    try {
      console.log('Client form submission:', data);
      onSubmit(data); // Let parent handle backend calls
      onClose();
    } catch (error) {
      console.error('Error submitting client:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleClientSubmit(formData);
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
              <h2 className="text-lg font-semibold text-gray-900">
                {editingClient ? 'Edit Client Entry' : 'Add Client Entry'}
              </h2>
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
                disabled={loading}
              >
                <option value="">{loading ? 'Loading clients...' : 'Select a client'}</option>
                {availableClients.map((client) => (
                  <option key={client} value={client}>
                    {client}
                  </option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a new client below</div>

              <input
                type="text"
                placeholder="Custom client name (optional)"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              />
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
                {editingClient ? 'Update Client Entry' : 'Add Client Entry'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

// Task Entry Form Component
export const TaskEntryForm = ({ onClose, onSubmit, editingTask }: { 
  onClose: () => void;
  onSubmit: (data: TaskEntryFormData) => void;
  editingTask?: TaskEntryFormData | null;
}) => {
  const [formData, setFormData] = useState<TaskEntryFormData>({
    startTime: editingTask?.startTime || '',
    endTime: editingTask?.endTime || '',
    taskName: editingTask?.taskName || '',
    description: editingTask?.description || '',
    hoursToSpend: editingTask?.hoursToSpend || 0,
    budgetHours: editingTask?.budgetHours || 0,
    project: editingTask?.project || '',
    team: editingTask?.team || '',
    status: editingTask?.status || ''
  });

  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      console.log('Task form submission started:', data);
      console.log('Form data validation:', {
        startTime: data.startTime,
        endTime: data.endTime,
        taskName: data.taskName,
        description: data.description,
        hasTask: !!data.taskName,
        hasDescription: !!data.description
      });
      onSubmit(data); // Let parent handle backend calls
      onClose();
    } catch (error) {
      console.error('Error submitting task:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Task form submit event triggered, current form data:', formData);
    
    // Validate required fields
    if (!formData.startTime || !formData.endTime) {
      console.error('Missing start or end time');
      return;
    }
    
    if (!formData.taskName && !formData.description) {
      console.error('Must provide either a task name or description');
      return;
    }
    
    handleTaskSubmit(formData);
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
              <div className="p-2 bg-amber-100 rounded-lg">
                <CheckSquare className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingTask ? 'Edit Task Entry' : 'Add Task Entry'}
              </h2>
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
                value={formData.taskName}
                onChange={(e) => setFormData({ ...formData, taskName: e.target.value })}
              >
                <option value="">Select a task</option>
                {TASKS.map((task) => (
                  <option key={task} value={task}>
                    {task}
                  </option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a custom task below</div>

              <input
                type="text"
                placeholder="Custom task name (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={formData.taskName}
                onChange={(e) => setFormData({ ...formData, taskName: e.target.value })}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Hours to Spend</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  value={formData.hoursToSpend}
                  onChange={(e) => setFormData({ ...formData, hoursToSpend: parseFloat(e.target.value) || 0 })}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Budget Hours</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  value={formData.budgetHours}
                  onChange={(e) => setFormData({ ...formData, budgetHours: parseFloat(e.target.value) || 0 })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Project</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  required
                >
                  <option value="">Select a project</option>
                  {PROJECTS.map((project) => (
                    <option key={project} value={project}>
                      {project}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Team</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  value={formData.team}
                  onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                  placeholder="Team name..."
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Status</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                required
              >
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="on_hold">On Hold</option>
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
                {editingTask ? 'Update Task Entry' : 'Add Task Entry'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

// Session Form Component
export const SessionForm = ({ onClose, onSubmit, editingSession }: { 
  onClose: () => void;
  onSubmit: (data: SessionFormData) => void;
  editingSession?: SessionFormData | null;
}) => {
  const [formData, setFormData] = useState<SessionFormData>({
    startTime: editingSession?.startTime || '',
    endTime: editingSession?.endTime || '',
    type: editingSession?.type || SESSION_TYPES[0]
  });

  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      console.log('Session form submission:', data);
      onSubmit(data); // Let parent handle backend calls
      onClose();
    } catch (error) {
      console.error('Error submitting session:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleSessionSubmit(formData);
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
              <div className="p-2 bg-rose-100 rounded-lg">
                <Video className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                {editingSession ? 'Edit Session' : 'Add Session'}
              </h2>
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
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">Select a session type</option>
                {SESSION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a custom session type below</div>

              <input
                type="text"
                placeholder="Custom session type (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
            </div>
            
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
                {editingSession ? 'Update Session' : 'Add Session'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

// Planned Session Form Component
export const PlannedSessionForm = ({ onClose, onSubmit }: { 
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
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 transform transition-all max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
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
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">Select a session type</option>
                {SESSION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <div className="text-sm text-gray-500">Or type a custom session type below</div>

              <input
                type="text"
                placeholder="Custom session type (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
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

// Plan Schedule Form Component
export const PlanScheduleForm = ({ onClose, onSubmit }: { 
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