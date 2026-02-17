"use client";

import { useState, useMemo } from "react";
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
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface TaskEntryFormProps {
  onClose: () => void;
  onSubmit: (data: TaskEntryFormData) => void;
  editingTask?: TaskEntryFormData | null;
  selectedDate?: Date;
}

const STATUS_OPTIONS = ['pending', 'in_progress', 'completed', 'on_hold'];

export const TaskEntryForm = ({
  onClose,
  onSubmit,
  editingTask,
  selectedDate
}: TaskEntryFormProps) => {
  const { t } = useTranslation();
  const { projects, loading: loadingProjects } = useProjectOptions();
  const styles = useFormStyles();

  const statusLabels = useMemo(() => ({
    pending: t.home.forms.status.pending,
    in_progress: t.home.forms.status.inProgress,
    completed: t.home.forms.status.completed,
    on_hold: t.home.forms.status.onHold
  }), [t]);

  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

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
  const title = isEditing ? t.home.forms.task.editTitle : t.home.forms.task.addTitle;
  const buttonText = isEditing ? t.home.forms.task.updateButton : t.home.forms.task.addButton;

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={CheckSquare} title={title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <DateInput
          label={t.home.forms.common.date}
          value={formData.entryDate}
          onChange={(val) => setFormData({ ...formData, entryDate: val })}
        />

        <TimeInput
          label={t.home.forms.common.startTime}
          value={formData.startTime}
          onChange={(val) => setFormData({ ...formData, startTime: val })}
        />

        <TimeInput
          label={t.home.forms.common.endTime}
          value={formData.endTime}
          onChange={(val) => setFormData({ ...formData, endTime: val })}
        />

        <SelectWithCustomInput
          label={t.home.forms.task.task}
          value={formData.taskName}
          onChange={(val) => setFormData({ ...formData, taskName: val })}
          options={TASKS}
          placeholder={t.home.forms.task.selectTask}
          customPlaceholder={t.home.forms.task.customTask}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <NumberInput
            label={t.home.forms.task.hoursToSpend}
            value={formData.hoursToSpend}
            onChange={(val) => setFormData({ ...formData, hoursToSpend: val })}
          />
          <NumberInput
            label={t.home.forms.task.budgetHours}
            value={formData.budgetHours}
            onChange={(val) => setFormData({ ...formData, budgetHours: val })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <SelectInput
            label={t.home.forms.project.project}
            value={formData.project}
            onChange={(val) => setFormData({ ...formData, project: val })}
            options={projects}
            placeholder={loadingProjects ? t.home.forms.common.loading : t.home.forms.project.selectProject}
            disabled={loadingProjects}
            required
          />
          <TextInput
            label={t.home.forms.task.team}
            value={formData.team}
            onChange={(val) => setFormData({ ...formData, team: val })}
            placeholder={t.home.forms.task.teamPlaceholder}
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium" style={styles.label}>{t.home.forms.task.status}</label>
          <select
            className="w-full px-2.5 py-2 sm:py-1.5 border rounded-md text-sm"
            style={styles.input}
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            required
          >
            <option value="">{t.home.forms.task.selectStatus}</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{statusLabels[status as keyof typeof statusLabels]}</option>
            ))}
          </select>
        </div>

        <TextArea
          label={t.home.forms.common.description}
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder={t.home.forms.task.descriptionPlaceholder}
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
