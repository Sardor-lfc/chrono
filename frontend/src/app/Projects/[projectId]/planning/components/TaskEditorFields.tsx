'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import type { PlanningTaskStatus } from '@/types';

interface ThemeColors {
  primary: string;
  secondary: string;
  border: string;
  background: string;
}

interface FieldProps {
  themeColors: ThemeColors;
}

interface TitleFieldProps extends FieldProps {
  value: string;
  onChange: (val: string) => void;
}

export function TitleField({ value, onChange, themeColors }: TitleFieldProps) {
  const { t } = useTranslation();
  return (
    <div>
      <Label htmlFor="title" style={{ color: themeColors.primary }}>
        {t.projects.taskFields.titleLabel}
      </Label>
      <Input
        id="title"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={t.projects.taskFields.titlePlaceholder}
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.border,
          color: themeColors.primary,
        }}
      />
    </div>
  );
}

interface DescriptionFieldProps extends FieldProps {
  value: string;
  onChange: (val: string) => void;
}

export function DescriptionField({ value, onChange, themeColors }: DescriptionFieldProps) {
  const { t } = useTranslation();
  return (
    <div>
      <Label htmlFor="description" style={{ color: themeColors.primary }}>
        {t.projects.taskFields.descriptionLabel}
      </Label>
      <textarea
        id="description"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={t.projects.taskFields.descriptionPlaceholder}
        rows={3}
        className="w-full px-3 py-2 border rounded-md resize-none"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.border,
          color: themeColors.primary,
        }}
      />
    </div>
  );
}

interface StatusFieldProps extends FieldProps {
  value: PlanningTaskStatus;
  onChange: (val: PlanningTaskStatus) => void;
}

export function StatusField({ value, onChange, themeColors }: StatusFieldProps) {
  const { t } = useTranslation();
  const STATUS_OPTIONS: { value: PlanningTaskStatus; label: string }[] = [
    { value: 'TODO', label: t.projects.taskStatus.todo },
    { value: 'IN_PROGRESS', label: t.projects.taskStatus.inProgress },
    { value: 'DONE', label: t.projects.taskStatus.done },
    { value: 'BLOCKED', label: t.projects.taskStatus.blocked },
  ];

  return (
    <div>
      <Label htmlFor="status" style={{ color: themeColors.primary }}>
        {t.projects.taskFields.statusLabel}
      </Label>
      <select
        id="status"
        value={value}
        onChange={e => onChange(e.target.value as PlanningTaskStatus)}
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
  );
}

interface DateFieldsProps extends FieldProps {
  startDate: string;
  endDate: string;
  onStartChange: (val: string) => void;
  onEndChange: (val: string) => void;
}

export function DateFields({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  themeColors,
}: DateFieldsProps) {
  const { t } = useTranslation();
  const inputStyle = {
    backgroundColor: themeColors.background,
    borderColor: themeColors.border,
    color: themeColors.primary,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <Label htmlFor="startDate" style={{ color: themeColors.primary }}>
          {t.projects.taskFields.startDateLabel}
        </Label>
        <Input
          id="startDate"
          type="date"
          value={startDate}
          onChange={e => onStartChange(e.target.value)}
          style={inputStyle}
        />
      </div>
      <div>
        <Label htmlFor="endDate" style={{ color: themeColors.primary }}>
          {t.projects.taskFields.endDateLabel}
        </Label>
        <Input
          id="endDate"
          type="date"
          value={endDate}
          onChange={e => onEndChange(e.target.value)}
          style={inputStyle}
        />
      </div>
    </div>
  );
}

interface HoursAndAssigneeProps extends FieldProps {
  estimatedHours: string;
  assigneeName: string;
  onHoursChange: (val: string) => void;
  onAssigneeChange: (val: string) => void;
}

export function HoursAndAssigneeFields({
  estimatedHours,
  assigneeName,
  onHoursChange,
  onAssigneeChange,
  themeColors,
}: HoursAndAssigneeProps) {
  const { t } = useTranslation();
  const inputStyle = {
    backgroundColor: themeColors.background,
    borderColor: themeColors.border,
    color: themeColors.primary,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <Label htmlFor="estimatedHours" style={{ color: themeColors.primary }}>
          {t.projects.taskFields.estimatedHoursLabel}
        </Label>
        <Input
          id="estimatedHours"
          type="number"
          min="0"
          step="0.5"
          value={estimatedHours}
          onChange={e => onHoursChange(e.target.value)}
          placeholder="0"
          style={inputStyle}
        />
      </div>
      <div>
        <Label htmlFor="assigneeName" style={{ color: themeColors.primary }}>
          {t.projects.taskFields.assigneeLabel}
        </Label>
        <Input
          id="assigneeName"
          value={assigneeName}
          onChange={e => onAssigneeChange(e.target.value)}
          placeholder={t.projects.taskFields.assigneePlaceholder}
          style={inputStyle}
        />
      </div>
    </div>
  );
}
