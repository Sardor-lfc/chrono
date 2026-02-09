'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PlanningTask, PlanningTaskStatus, CreatePlanningTaskRequest } from '@/types';
import { KANBAN_COLUMNS } from '../types';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface TaskModalProps {
  isOpen: boolean;
  task: PlanningTask | null;
  projectId: number;
  onClose: () => void;
  onSave: (data: CreatePlanningTaskRequest) => Promise<void>;
  onUpdate: (taskId: number, data: Partial<CreatePlanningTaskRequest>) => Promise<void>;
}

export default function TaskModal({
  isOpen,
  task,
  projectId,
  onClose,
  onSave,
  onUpdate,
}: TaskModalProps) {
  const { t } = useTranslation();
  const isEditing = task !== null;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<PlanningTaskStatus>('TODO');
  const [estimatedHours, setEstimatedHours] = useState('');
  const [assigneeName, setAssigneeName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const getColumnTitle = (columnId: PlanningTaskStatus): string => {
    const columnMap: Record<PlanningTaskStatus, string> = {
      TODO: t.kanban.columns.todo,
      IN_PROGRESS: t.kanban.columns.inProgress,
      BLOCKED: t.kanban.columns.blocked,
      DONE: t.kanban.columns.done,
    };
    return columnMap[columnId] || columnId;
  };

  // reset form when modal opens/closes or task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
      setEstimatedHours(task.estimatedHours?.toString() || '');
      setAssigneeName(task.assigneeName || '');
      setStartDate(task.startDate || '');
      setEndDate(task.endDate || '');
    } else {
      setTitle('');
      setDescription('');
      setStatus('TODO');
      setEstimatedHours('');
      setAssigneeName('');
      setStartDate('');
      setEndDate('');
    }
  }, [task, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSaving(true);
    try {
      const data: CreatePlanningTaskRequest = {
        projectId,
        title: title.trim(),
        description: description.trim() || undefined,
        status,
        estimatedHours: estimatedHours ? parseFloat(estimatedHours) : undefined,
        assigneeName: assigneeName.trim() || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      };

      if (isEditing && task) {
        await onUpdate(task.id, data);
      } else {
        await onSave(data);
      }
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-3 sm:mx-4">
        <div className="flex items-center justify-between px-3 sm:px-4 py-3 border-b">
          <h2 className="text-base sm:text-lg font-semibold">
            {isEditing ? t.kanban.modal.editTask : t.kanban.modal.newTask}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-3 sm:p-4 space-y-3 sm:space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.titleLabel}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t.kanban.modal.titlePlaceholder}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.descriptionLabel}</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder={t.kanban.modal.descriptionPlaceholder}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.statusLabel}</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PlanningTaskStatus)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {KANBAN_COLUMNS.map((col) => (
                  <option key={col.id} value={col.id}>{getColumnTitle(col.id)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.estimatedHoursLabel}</label>
              <input
                type="number"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                min="0"
                step="0.5"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.assigneeLabel}</label>
            <input
              type="text"
              value={assigneeName}
              onChange={(e) => setAssigneeName(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t.kanban.modal.assigneePlaceholder}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.startDateLabel}</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.kanban.modal.dueDateLabel}</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>{t.kanban.modal.cancel}</Button>
            <Button type="submit" disabled={isSaving || !title.trim()}>
              {isSaving ? t.kanban.modal.saving : isEditing ? t.kanban.modal.update : t.kanban.modal.create}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
