'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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

const STATUS_OPTIONS: { value: PlanningTaskStatus; label: string }[] = [
  { value: 'TODO', label: 'To Do' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'DONE', label: 'Done' },
  { value: 'BLOCKED', label: 'Blocked' },
];

interface TitleFieldProps extends FieldProps {
  value: string;
  onChange: (val: string) => void;
}

export function TitleField({ value, onChange, themeColors }: TitleFieldProps) {
  return (
    <div>
      <Label htmlFor="title" style={{ color: themeColors.primary }}>
        Task Title *
      </Label>
      <Input
        id="title"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Enter task title"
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
  return (
    <div>
      <Label htmlFor="description" style={{ color: themeColors.primary }}>
        Description
      </Label>
      <textarea
        id="description"
        value={value}
        onChange={e => onChange(e.target.value)}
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
  );
}

interface StatusFieldProps extends FieldProps {
  value: PlanningTaskStatus;
  onChange: (val: PlanningTaskStatus) => void;
}

export function StatusField({ value, onChange, themeColors }: StatusFieldProps) {
  return (
    <div>
      <Label htmlFor="status" style={{ color: themeColors.primary }}>
        Status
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
  const inputStyle = {
    backgroundColor: themeColors.background,
    borderColor: themeColors.border,
    color: themeColors.primary,
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <Label htmlFor="startDate" style={{ color: themeColors.primary }}>
          Start Date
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
          End Date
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
  const inputStyle = {
    backgroundColor: themeColors.background,
    borderColor: themeColors.border,
    color: themeColors.primary,
  };

  return (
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
          onChange={e => onHoursChange(e.target.value)}
          placeholder="0"
          style={inputStyle}
        />
      </div>
      <div>
        <Label htmlFor="assigneeName" style={{ color: themeColors.primary }}>
          Assignee
        </Label>
        <Input
          id="assigneeName"
          value={assigneeName}
          onChange={e => onAssigneeChange(e.target.value)}
          placeholder="Enter assignee name"
          style={inputStyle}
        />
      </div>
    </div>
  );
}
