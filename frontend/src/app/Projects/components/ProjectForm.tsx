

'use client';

import React, { useState } from 'react';
import { CreateProjectData, ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/contexts/ThemeContext';

interface ProjectFormProps {
  // Form mode
  isEdit: boolean;
  
  // Form data
  formData: CreateProjectData;
  editingProject?: ProjectEntry | null;
  
  // Form handlers
  onFormDataChange: (data: CreateProjectData) => void;
  onEditingProjectChange?: (project: ProjectEntry | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  
  // Task management
  taskInput: string;
  onTaskInputChange: (value: string) => void;
  onAddTask: () => void;
  onRemoveTask: (task: string) => void;
}

// Predefined options for dropdowns
const TEAMS = ['Frontend Team', 'Backend Team', 'Full Stack Team', 'Design Team', 'DevOps Team'];
const AVAILABLE_TASKS = ['Design', 'Development', 'Testing', 'Deployment', 'Documentation', 'Code Review'];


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
  onRemoveTask
}) => {
  const { themeColors } = useTheme();

  return (
    <form onSubmit={onSubmit} className="space-y-4">{/* Form content will have themed colors */}
      {/* Project Name and Budget Hours Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? "editName" : "name"} style={{ color: themeColors.primary }}>Project Name</Label>
          <Input
            id={isEdit ? "editName" : "name"}
            value={formData.name}
            onChange={(e) => onFormDataChange({...formData, name: e.target.value})}
            placeholder="Enter project name"
            required
            style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? "editBudgetHours" : "budgetHours"} style={{ color: themeColors.primary }}>Budget Hours</Label>
          <Input
            id={isEdit ? "editBudgetHours" : "budgetHours"}
            type="number"
            value={formData.budgetHours}
            onChange={(e) => onFormDataChange({...formData, budgetHours: parseInt(e.target.value) || 0})}
            placeholder="Total hours budgeted"
            required
            style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}
          />
        </div>
      </div>
      
      {/* Client and Hourly Rate Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? "editClient" : "client"} style={{ color: themeColors.primary }}>Client</Label>
          <Input
            id={isEdit ? "editClient" : "client"}
            value={formData.client}
            onChange={(e) => onFormDataChange({...formData, client: e.target.value})}
            placeholder="Client name"
            required
            style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? "editHourlyRate" : "hourlyRate"} style={{ color: themeColors.primary }}>Hourly Rate ($)</Label>
          <Input
            id={isEdit ? "editHourlyRate" : "hourlyRate"}
            type="number"
            step="0.01"
            value={formData.hourlyRate}
            onChange={(e) => onFormDataChange({...formData, hourlyRate: parseFloat(e.target.value) || 0})}
            placeholder="Rate per hour"
            required
            style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}
          />
        </div>
      </div>
      
      {/* Team and Status Row (Status only for edit mode) */}
      <div className={isEdit ? "grid grid-cols-2 gap-4" : ""}>
        <div>
          <Label htmlFor={isEdit ? "editTeam" : "team"} style={{ color: themeColors.primary }}>Team</Label>
          <Select value={formData.team} onValueChange={(value) => onFormDataChange({...formData, team: value})}>
            <SelectTrigger style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}>
              <SelectValue placeholder="Select a team" />
            </SelectTrigger>
            <SelectContent style={{ backgroundColor: themeColors.background }}>
              {TEAMS.map((team) => (
                <SelectItem key={team} value={team} style={{ color: themeColors.primary }}>{team}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status field - Only show in edit mode */}
        {isEdit && editingProject && onEditingProjectChange && (
          <div>
            <Label htmlFor="editStatus" style={{ color: themeColors.primary }}>Status</Label>
            <Select
              value={editingProject.status || 'in-progress'}
              onValueChange={(value) => onEditingProjectChange({
                ...editingProject,
                status: value as 'in-progress' | 'completed'
              })}
            >
              <SelectTrigger style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent style={{ backgroundColor: themeColors.background }}>
                <SelectItem value="in-progress" style={{ color: themeColors.primary }}>In Progress</SelectItem>
                <SelectItem value="completed" style={{ color: themeColors.primary }}>Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      
      {/* Task Management Section */}
      <div>
        <Label style={{ color: themeColors.primary }}>Tasks</Label>
        <div className="space-y-2">
          {/* Task Input and Add Button */}
          <div className="flex gap-2">
            <Select value={taskInput} onValueChange={onTaskInputChange}>
              <SelectTrigger className="flex-1" style={{ borderColor: themeColors.secondary + '60', color: themeColors.primary }}>
                <SelectValue placeholder="Select a task" />
              </SelectTrigger>
              <SelectContent style={{ backgroundColor: themeColors.background }}>
                {AVAILABLE_TASKS.map((task) => (
                  <SelectItem key={task} value={task} style={{ color: themeColors.primary }}>{task}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" onClick={onAddTask} variant="outline" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
              Add
            </Button>
          </div>

          {/* Current Tasks Display */}
          <div className="flex flex-wrap gap-2">
            {formData.tasks.length > 0 ? (
              formData.tasks.map((task) => (
                <Badge
                  key={task}
                  variant="secondary"
                  className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                  onClick={() => onRemoveTask(task)}
                  title="Click to remove task"
                  style={{ backgroundColor: themeColors.secondary + '20', color: themeColors.secondary }}
                >
                  {task} ×
                </Badge>
              ))
            ) : (
              <span className="text-sm" style={{ color: themeColors.secondary }}>No tasks added yet</span>
            )}
          </div>
        </div>
      </div>
      
      {/* Form Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t" style={{ borderColor: themeColors.secondary + '40' }}>
        <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: themeColors.secondary, color: themeColors.secondary }}>
          Cancel
        </Button>
        <Button type="submit" style={{ backgroundColor: themeColors.primary, color: '#FFFFFF' }} className="hover:opacity-90">
          {isEdit ? 'Update Project' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm; 