import { useState, useEffect, useCallback } from 'react';
import type {
  PlanningTask,
  PlanningTaskStatus,
  CreatePlanningTaskRequest,
  UpdatePlanningTaskRequest,
} from '@/types';

interface FormState {
  title: string;
  description: string;
  status: PlanningTaskStatus;
  startDate: string;
  endDate: string;
  estimatedHours: string;
  assigneeName: string;
  selectedDependencies: number[];
}

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  status: 'TODO',
  startDate: '',
  endDate: '',
  estimatedHours: '',
  assigneeName: '',
  selectedDependencies: [],
};

function formStateFromTask(task: PlanningTask): FormState {
  return {
    title: task.title,
    description: task.description || '',
    status: task.status,
    startDate: task.startDate || '',
    endDate: task.endDate || '',
    estimatedHours: task.estimatedHours?.toString() || '',
    assigneeName: task.assigneeName || '',
    selectedDependencies: task.dependsOnIds || [],
  };
}

export function useTaskForm(
  task: PlanningTask | null,
  dialogOpen: boolean,
  onSave: (data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest) => Promise<void>
) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = task !== null;

  // Reset form when task changes or dialog opens
  useEffect(() => {
    if (task) {
      setForm(formStateFromTask(task));
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [task, dialogOpen]);

  const updateField = useCallback(<K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const toggleDependency = useCallback((taskId: number) => {
    setForm(prev => ({
      ...prev,
      selectedDependencies: prev.selectedDependencies.includes(taskId)
        ? prev.selectedDependencies.filter(id => id !== taskId)
        : [...prev.selectedDependencies, taskId],
    }));
  }, []);

  const validate = useCallback((): string | null => {
    if (!form.title.trim()) {
      return 'Task title is required';
    }

    if (form.estimatedHours) {
      const hours = parseFloat(form.estimatedHours);
      if (isNaN(hours) || hours < 0) {
        return 'Estimated hours must be a positive number';
      }
    }

    return null;
  }, [form.title, form.estimatedHours]);

  const handleSave = useCallback(async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError('');

    try {
      const hours = form.estimatedHours ? parseFloat(form.estimatedHours) : null;

      const data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest = {
        title: form.title.trim(),
        description: form.description.trim() || undefined,
        status: form.status,
        startDate: form.startDate || null,
        endDate: form.endDate || null,
        estimatedHours: hours,
        assigneeName: form.assigneeName.trim() || null,
        dependsOnIds: form.selectedDependencies,
      };

      await onSave(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save task';
      setError(msg);
    } finally {
      setSaving(false);
    }
  }, [form, validate, onSave]);

  return {
    form,
    updateField,
    toggleDependency,
    saving,
    error,
    isEditing,
    handleSave,
  };
}
