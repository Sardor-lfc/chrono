'use client';

import React from 'react';
import { CreateProjectData, ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/contexts/ThemeContext';
import { PROJECT_CONSTANTS } from '../utils/projectUtils';

interface ProjectFormProps {
  isEdit: boolean;
  formData: CreateProjectData;
  editingProject?: ProjectEntry | null;
  onFormDataChange: (data: CreateProjectData) => void;
  onEditingProjectChange?: (project: ProjectEntry | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  taskInput: string;
  onTaskInputChange: (value: string) => void;
  onAddTask: () => void;
  onRemoveTask: (task: string) => void;
}

// Form for creating or editing a project
const ProjectForm: React.FC<ProjectFormProps> = ({
  isEdit,
  formData,
  editingProject,
  onFormDataChange,
  onEditingProjectChange,
  onSubmit,
  onCancel,
  taskInput,
  onTaskInputChange,
  onAddTask,
  onRemoveTask,
}) => {
  const { themeColors } = useTheme();

  // Common input style used across all form fields
  const inputStyle = {
    borderColor: themeColors.secondary + '60',
    color: themeColors.primary,
  };

  // Updates a single field in the form data
  const updateField = (field: keyof CreateProjectData, value: string | number) => {
    onFormDataChange({ ...formData, [field]: value });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Row 1: Project name and budget hours */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? 'editName' : 'name'} style={{ color: themeColors.primary }}>
            Project Name
          </Label>
          <Input
            id={isEdit ? 'editName' : 'name'}
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Enter project name"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? 'editBudgetHours' : 'budgetHours'} style={{ color: themeColors.primary }}>
            Budget Hours
          </Label>
          <Input
            id={isEdit ? 'editBudgetHours' : 'budgetHours'}
            type="number"
            value={formData.budgetHours}
            onChange={(e) => updateField('budgetHours', parseInt(e.target.value) || 0)}
            placeholder="Total hours budgeted"
            required
            style={inputStyle}
          />
        </div>
      </div>

      {/* Row 2: Client and hourly rate */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? 'editClient' : 'client'} style={{ color: themeColors.primary }}>
            Client
          </Label>
          <Input
            id={isEdit ? 'editClient' : 'client'}
            value={formData.client}
            onChange={(e) => updateField('client', e.target.value)}
            placeholder="Client name"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? 'editHourlyRate' : 'hourlyRate'} style={{ color: themeColors.primary }}>
            Hourly Rate ($)
          </Label>
          <Input
            id={isEdit ? 'editHourlyRate' : 'hourlyRate'}
            type="number"
            step="0.01"
            value={formData.hourlyRate}
            onChange={(e) => updateField('hourlyRate', parseFloat(e.target.value) || 0)}
            placeholder="Rate per hour"
            required
            style={inputStyle}
          />
        </div>
      </div>

      {/* Row 3: Team selector (and status if editing) */}
      <div className={isEdit ? 'grid grid-cols-2 gap-4' : ''}>
        <div>
          <Label htmlFor={isEdit ? 'editTeam' : 'team'} style={{ color: themeColors.primary }}>
            Team
          </Label>
          <Select
            value={formData.team}
            onValueChange={(value) => updateField('team', value)}
          >
            <SelectTrigger style={inputStyle}>
              <SelectValue placeholder="Select a team" />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: themeColors.background }}>
              {PROJECT_CONSTANTS.TEAM_OPTIONS.map((team) => (
                <SelectItem key={team} value={team} style={{ color: themeColors.primary }}>
                  {team}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status dropdown - only visible when editing */}
        {isEdit && editingProject && onEditingProjectChange && (
          <div>
            <Label htmlFor="editStatus" style={{ color: themeColors.primary }}>
              Status
            </Label>
            <Select
              value={editingProject.status || 'in-progress'}
              onValueChange={(value) =>
                onEditingProjectChange({
                  ...editingProject,
                  status: value as 'in-progress' | 'completed',
                })
              }
            >
              <SelectTrigger style={inputStyle}>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent style={{ backgroundColor: themeColors.background }}>
                <SelectItem value="in-progress" style={{ color: themeColors.primary }}>
                  In Progress
                </SelectItem>
                <SelectItem value="completed" style={{ color: themeColors.primary }}>
                  Completed
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Task management section */}
      <div>
        <Label style={{ color: themeColors.primary }}>Tasks</Label>
        <div className="space-y-2">
          {/* Task selector and add button */}
          <div className="flex gap-2">
            <Select value={taskInput} onValueChange={onTaskInputChange}>
              <SelectTrigger className="flex-1" style={inputStyle}>
                <SelectValue placeholder="Select a task" />
              </SelectTrigger>
              <SelectContent style={{ backgroundColor: themeColors.background }}>
                {PROJECT_CONSTANTS.TASK_TYPES.map((task) => (
                  <SelectItem key={task} value={task} style={{ color: themeColors.primary }}>
                    {task}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              onClick={onAddTask}
              variant="outline"
              style={{ borderColor: themeColors.primary, color: themeColors.primary }}
            >
              Add
            </Button>
          </div>

          {/* List of selected tasks - click to remove */}
          <div className="flex flex-wrap gap-2">
            {formData.tasks.length > 0 ? (
              formData.tasks.map((task) => (
                <Badge
                  key={task}
                  variant="secondary"
                  className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                  onClick={() => onRemoveTask(task)}
                  title="Click to remove task"
                  style={{
                    backgroundColor: themeColors.secondary + '20',
                    color: themeColors.secondary,
                  }}
                >
                  {task} ×
                </Badge>
              ))
            ) : (
              <span className="text-sm" style={{ color: themeColors.secondary }}>
                No tasks added yet
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Form buttons */}
      <div
        className="flex justify-end gap-3 pt-4 border-t"
        style={{ borderColor: themeColors.secondary + '40' }}
      >
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }}
          className="hover:opacity-90"
        >
          {isEdit ? 'Update Project' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm;
