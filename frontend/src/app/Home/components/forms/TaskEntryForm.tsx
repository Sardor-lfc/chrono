"use client";

import { useState } from "react";
import { CheckSquare } from "lucide-react";
import { TaskEntryFormData } from "../../types";
import { TASKS } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import {
  DateInput,
  TimeInput,
  TextInput,
  NumberInput,
  TextArea,
  SelectInput,
  SelectWithCustomInput,
  useFormStyles
} from "./FormInputs";
import { useProjectOptions } from "./useFormData";

// form for creating/editing tasks
// tasks have more details like budget hours, team, status

interface TaskEntryFormProps {
  onClose: () => void;
  onSubmit: (data: TaskEntryFormData) => void;
  editingTask?: TaskEntryFormData | null;
  selectedDate?: Date;  // the date currently selected on the calendar
}

// status options for tasks
const STATUS_OPTIONS = ['pending', 'in_progress', 'completed', 'on_hold'];
const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
  on_hold: 'On Hold'
};

export const TaskEntryForm = ({
  onClose,
  onSubmit,
  editingTask,
  selectedDate
}: TaskEntryFormProps) => {
  const { projects, loading: loadingProjects } = useProjectOptions();
  const styles = useFormStyles();

  // get default date: use selectedDate from calendar, or fall back to today
  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  // include id if editing so handler knows to update not create
  const [formData, setFormData] = useState<TaskEntryFormData>({
    id: editingTask?.id,
    entryDate: editingTask?.entryDate || getDefaultDate(),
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startTime || !formData.endTime) return;
    if (!formData.taskName && !formData.description) return;
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingTask;
  const title = isEditing ? 'Edit Task Entry' : 'Add Task Entry';
  const buttonText = isEditing ? 'Update Task Entry' : 'Add Task Entry';

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={CheckSquare} title={title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        {/* date input */}
        <DateInput
          label="Date"
          value={formData.entryDate}
          onChange={(val) => setFormData({ ...formData, entryDate: val })}
        />

        {/* time inputs */}
        <TimeInput
          label="Start Time"
          value={formData.startTime}
          onChange={(val) => setFormData({ ...formData, startTime: val })}
        />

        <TimeInput
          label="End Time"
          value={formData.endTime}
          onChange={(val) => setFormData({ ...formData, endTime: val })}
        />

        {/* task selection */}
        <SelectWithCustomInput
          label="Task"
          value={formData.taskName}
          onChange={(val) => setFormData({ ...formData, taskName: val })}
          options={TASKS}
          placeholder="Select a task"
          customPlaceholder="Custom task name (optional)"
        />

        {/* hours row */}
        <div className="grid grid-cols-2 gap-2">
          <NumberInput
            label="Hours to Spend"
            value={formData.hoursToSpend}
            onChange={(val) => setFormData({ ...formData, hoursToSpend: val })}
          />
          <NumberInput
            label="Budget Hours"
            value={formData.budgetHours}
            onChange={(val) => setFormData({ ...formData, budgetHours: val })}
          />
        </div>

        {/* project and team row */}
        <div className="grid grid-cols-2 gap-2">
          <SelectInput
            label="Project"
            value={formData.project}
            onChange={(val) => setFormData({ ...formData, project: val })}
            options={projects}
            placeholder={loadingProjects ? 'Loading...' : 'Select a project'}
            disabled={loadingProjects}
            required
          />
          <TextInput
            label="Team"
            value={formData.team}
            onChange={(val) => setFormData({ ...formData, team: val })}
            placeholder="Team name..."
            required
          />
        </div>

        {/* status dropdown */}
        <div className="space-y-1">
          <label className="text-xs font-medium" style={styles.label}>Status</label>
          <select
            className="w-full px-2.5 py-1.5 border rounded-md text-sm"
            style={styles.input}
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            required
          >
            <option value="">Select status</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{STATUS_LABELS[status]}</option>
            ))}
          </select>
        </div>

        {/* description */}
        <TextArea
          label="Description"
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder="Describe the task details..."
        />

        <FormButtons
          onCancel={onClose}
          submitText={buttonText}
          submitIcon={CheckSquare}
        />
      </form>
    </FormWrapper>
  );
};
