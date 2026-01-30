'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import { AlertCircle, Paperclip } from 'lucide-react';
import { AttachmentsSection } from '@/components/attachments';
import type {
  PlanningTask,
  CreatePlanningTaskRequest,
  UpdatePlanningTaskRequest,
} from '@/types';

import { useTaskForm } from './useTaskForm';
import {
  TitleField,
  DescriptionField,
  StatusField,
  DateFields,
  HoursAndAssigneeFields,
} from './TaskEditorFields';
import DependencyPicker, { DependentTasks } from './DependencyPicker';

interface TaskEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: PlanningTask | null;
  allTasks: PlanningTask[];
  onSave: (data: CreatePlanningTaskRequest | UpdatePlanningTaskRequest) => Promise<void>;
}

export default function TaskEditor({
  open,
  onOpenChange,
  task,
  allTasks,
  onSave,
}: TaskEditorProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  const {
    form,
    updateField,
    toggleDependency,
    saving,
    error,
    isEditing,
    handleSave,
  } = useTaskForm(task, open, onSave);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: themeColors.background }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: themeColors.primary }}>
            {isEditing ? t.projects.taskEditor.editTitle : t.projects.taskEditor.createTitle}
          </DialogTitle>
          <DialogDescription style={{ color: themeColors.secondary }}>
            {isEditing
              ? t.projects.taskEditor.editDescription
              : t.projects.taskEditor.createDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {error && <ErrorBanner message={error} />}

          <TitleField
            value={form.title}
            onChange={val => updateField('title', val)}
            themeColors={themeColors}
          />

          <DescriptionField
            value={form.description}
            onChange={val => updateField('description', val)}
            themeColors={themeColors}
          />

          <StatusField
            value={form.status}
            onChange={val => updateField('status', val)}
            themeColors={themeColors}
          />

          <DateFields
            startDate={form.startDate}
            endDate={form.endDate}
            onStartChange={val => updateField('startDate', val)}
            onEndChange={val => updateField('endDate', val)}
            themeColors={themeColors}
          />

          <HoursAndAssigneeFields
            estimatedHours={form.estimatedHours}
            assigneeName={form.assigneeName}
            onHoursChange={val => updateField('estimatedHours', val)}
            onAssigneeChange={val => updateField('assigneeName', val)}
            themeColors={themeColors}
          />

          <DependencyPicker
            task={task}
            allTasks={allTasks}
            selected={form.selectedDependencies}
            onToggle={toggleDependency}
            themeColors={themeColors}
          />

          {isEditing && task && (
            <DependentTasks task={task} allTasks={allTasks} themeColors={themeColors} />
          )}

          {isEditing && task && (
            <div>
              <Label style={{ color: themeColors.primary }}>
                <Paperclip className="w-4 h-4 inline mr-1" />
                {t.projects.taskEditor.attachments}
              </Label>
              <div className="mt-2">
                <AttachmentsSection
                  taskId={task.id}
                  projectId={task.projectId ?? undefined}
                  title={t.projects.taskEditor.taskFiles}
                  collapsible={false}
                  className="border-0 shadow-none"
                />
              </div>
            </div>
          )}
        </div>

        <div
          className="flex justify-end gap-2 pt-4 border-t"
          style={{ borderColor: themeColors.border }}
        >
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
            style={{ borderColor: themeColors.border, color: themeColors.secondary }}
          >
            {t.projects.taskEditor.cancel}
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
          >
            {saving ? t.projects.taskEditor.saving : isEditing ? t.projects.taskEditor.saveChanges : t.projects.taskEditor.createTask}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
      <AlertCircle className="w-4 h-4" />
      {message}
    </div>
  );
}
