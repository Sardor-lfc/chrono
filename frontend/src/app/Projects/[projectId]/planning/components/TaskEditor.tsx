'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/contexts/ThemeContext';
import { X, AlertCircle, Link2 } from 'lucide-react';
import type {
  PlanningTask,
  PlanningTaskStatus,
  CreatePlanningTaskRequest,
  UpdatePlanningTaskRequest,
} from '@/types';

interface TaskEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: PlanningTask | null;
  allTasks: PlanningTask[];
  onSave: (data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest) => Promise<void>;
}

const STATUS_OPTIONS: { value: PlanningTaskStatus; label: string }[] = [
  { value: 'TODO', label: 'To Do' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'DONE', label: 'Done' },
  { value: 'BLOCKED', label: 'Blocked' },
];

export default function TaskEditor({
  open,
  onOpenChange,
  task,
  allTasks,
  onSave,
}: TaskEditorProps) {
  const { themeColors } = useTheme();
  const isEditing = task !== null;

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<PlanningTaskStatus>('TODO');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [estimatedHours, setEstimatedHours] = useState('');
  const [assigneeName, setAssigneeName] = useState('');
  const [selectedDependencies, setSelectedDependencies] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Reset form when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
      setStartDate(task.startDate || '');
      setEndDate(task.endDate || '');
      setEstimatedHours(task.estimatedHours?.toString() || '');
      setAssigneeName(task.assigneeName || '');
      setSelectedDependencies(task.dependsOnIds || []);
    } else {
      setTitle('');
      setDescription('');
      setStatus('TODO');
      setStartDate('');
      setEndDate('');
      setEstimatedHours('');
      setAssigneeName('');
      setSelectedDependencies([]);
    }
    setError('');
  }, [task, open]);

  // Get available tasks for dependency selection (exclude self and descendants)
  const getAvailableDependencies = () => {
    if (!task) {
      // New task - all tasks are available
      return allTasks;
    }

    // Get all descendant IDs to exclude
    const getDescendantIds = (taskId: number): number[] => {
      const children = allTasks.filter(t => t.parentTaskId === taskId);
      return children.flatMap(c => [c.id, ...getDescendantIds(c.id)]);
    };

    const excludeIds = new Set([task.id, ...getDescendantIds(task.id)]);

    // Also exclude tasks that already depend on this task (would create cycle)
    const dependentIds = new Set(task.dependentIds || []);

    return allTasks.filter(t => !excludeIds.has(t.id) && !dependentIds.has(t.id));
  };

  // Toggle dependency selection
  const toggleDependency = (taskId: number) => {
    setSelectedDependencies(prev =>
      prev.includes(taskId)
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  // Handle save
  const handleSave = async () => {
    // Validate
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    const hours = estimatedHours ? parseFloat(estimatedHours) : null;
    if (estimatedHours && (isNaN(hours!) || hours! < 0)) {
      setError('Estimated hours must be a positive number');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest = {
        title: title.trim(),
        description: description.trim() || undefined,
        status,
        startDate: startDate || null,
        endDate: endDate || null,
        estimatedHours: hours,
        assigneeName: assigneeName.trim() || null,
        dependsOnIds: selectedDependencies,
      };

      await onSave(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save task';
      setError(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const availableDependencies = getAvailableDependencies();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: themeColors.background }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: themeColors.primary }}>
            {isEditing ? 'Edit Task' : 'Create Task'}
          </DialogTitle>
          <DialogDescription style={{ color: themeColors.secondary }}>
            {isEditing
              ? 'Update task details, status, and dependencies'
              : 'Add a new task with estimates and dependencies'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Error message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <Label htmlFor="title" style={{ color: themeColors.primary }}>
              Task Title *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.border,
                color: themeColors.primary,
              }}
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" style={{ color: themeColors.primary }}>
              Description
            </Label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description (optional)"
              rows={3}
              className="w-full px-3 py-2 border rounded-md resize-none"
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.border,
                color: themeColors.primary,
              }}
            />
          </div>

          {/* Status */}
          <div>
            <Label htmlFor="status" style={{ color: themeColors.primary }}>
              Status
            </Label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PlanningTaskStatus)}
              className="w-full px-3 py-2 border rounded-md"
              style={{
                backgroundColor: themeColors.background,
                borderColor: themeColors.border,
                color: themeColors.primary,
              }}
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Dates row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate" style={{ color: themeColors.primary }}>
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.border,
                  color: themeColors.primary,
                }}
              />
            </div>
            <div>
              <Label htmlFor="endDate" style={{ color: themeColors.primary }}>
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.border,
                  color: themeColors.primary,
                }}
              />
            </div>
          </div>

          {/* Estimated hours and Assignee row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="estimatedHours" style={{ color: themeColors.primary }}>
                Estimated Hours
              </Label>
              <Input
                id="estimatedHours"
                type="number"
                min="0"
                step="0.5"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(e.target.value)}
                placeholder="0"
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.border,
                  color: themeColors.primary,
                }}
              />
            </div>
            <div>
              <Label htmlFor="assigneeName" style={{ color: themeColors.primary }}>
                Assignee
              </Label>
              <Input
                id="assigneeName"
                value={assigneeName}
                onChange={(e) => setAssigneeName(e.target.value)}
                placeholder="Enter assignee name"
                style={{
                  backgroundColor: themeColors.background,
                  borderColor: themeColors.border,
                  color: themeColors.primary,
                }}
              />
            </div>
          </div>

          {/* Dependencies section */}
          <div>
            <Label style={{ color: themeColors.primary }}>
              <Link2 className="w-4 h-4 inline mr-1" />
              Dependencies (This task depends on:)
            </Label>
            <p className="text-xs mb-2" style={{ color: themeColors.secondary }}>
              Select tasks that must be completed before this task can start
            </p>

            {availableDependencies.length > 0 ? (
              <div
                className="border rounded-md max-h-40 overflow-y-auto"
                style={{ borderColor: themeColors.border }}
              >
                {availableDependencies.map(depTask => (
                  <label
                    key={depTask.id}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-opacity-50 cursor-pointer"
                    style={{
                      backgroundColor: selectedDependencies.includes(depTask.id)
                        ? `${themeColors.primary}20`
                        : 'transparent',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedDependencies.includes(depTask.id)}
                      onChange={() => toggleDependency(depTask.id)}
                      className="rounded"
                    />
                    <span style={{ color: themeColors.primary }}>{depTask.title}</span>
                    {depTask.endDate && (
                      <span className="text-xs" style={{ color: themeColors.secondary }}>
                        (ends {depTask.endDate})
                      </span>
                    )}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm p-3" style={{ color: themeColors.secondary }}>
                No other tasks available for dependencies
              </p>
            )}

            {/* Selected dependencies display */}
            {selectedDependencies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedDependencies.map(depId => {
                  const depTask = allTasks.find(t => t.id === depId);
                  return depTask ? (
                    <span
                      key={depId}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor: `${themeColors.primary}20`,
                        color: themeColors.primary,
                      }}
                    >
                      {depTask.title}
                      <button
                        type="button"
                        onClick={() => toggleDependency(depId)}
                        className="hover:opacity-70"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ) : null;
                })}
              </div>
            )}
          </div>

          {/* Tasks that depend on this (read-only, when editing) */}
          {isEditing && task?.dependentIds && task.dependentIds.length > 0 && (
            <div>
              <Label style={{ color: themeColors.secondary }}>
                Tasks depending on this task:
              </Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {task.dependentIds.map(depId => {
                  const depTask = allTasks.find(t => t.id === depId);
                  return depTask ? (
                    <span
                      key={depId}
                      className="px-2 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor: themeColors.cardBg,
                        color: themeColors.secondary,
                      }}
                    >
                      {depTask.title}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="flex justify-end gap-2 pt-4 border-t" style={{ borderColor: themeColors.border }}>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
            style={{ borderColor: themeColors.border, color: themeColors.secondary }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
          >
            {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
