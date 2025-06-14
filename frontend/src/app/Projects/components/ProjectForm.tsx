

'use client';

import React, { useState } from 'react';
import { CreateProjectData, ProjectEntry } from '@/types/ProjectEntry';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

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
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Project Name and Budget Hours Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? "editName" : "name"}>Project Name</Label>
          <Input
            id={isEdit ? "editName" : "name"}
            value={formData.name}
            onChange={(e) => onFormDataChange({...formData, name: e.target.value})}
            placeholder="Enter project name"
            required
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? "editBudgetHours" : "budgetHours"}>Budget Hours</Label>
          <Input
            id={isEdit ? "editBudgetHours" : "budgetHours"}
            type="number"
            value={formData.budgetHours}
            onChange={(e) => onFormDataChange({...formData, budgetHours: parseInt(e.target.value) || 0})}
            placeholder="Total hours budgeted"
            required
          />
        </div>
      </div>
      
      {/* Client and Hourly Rate Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor={isEdit ? "editClient" : "client"}>Client</Label>
          <Input
            id={isEdit ? "editClient" : "client"}
            value={formData.client}
            onChange={(e) => onFormDataChange({...formData, client: e.target.value})}
            placeholder="Client name"
            required
          />
        </div>
        <div>
          <Label htmlFor={isEdit ? "editHourlyRate" : "hourlyRate"}>Hourly Rate ($)</Label>
          <Input
            id={isEdit ? "editHourlyRate" : "hourlyRate"}
            type="number"
            step="0.01"
            value={formData.hourlyRate}
            onChange={(e) => onFormDataChange({...formData, hourlyRate: parseFloat(e.target.value) || 0})}
            placeholder="Rate per hour"
            required
          />
        </div>
      </div>
      
      {/* Team and Status Row (Status only for edit mode) */}
      <div className={isEdit ? "grid grid-cols-2 gap-4" : ""}>
        <div>
          <Label htmlFor={isEdit ? "editTeam" : "team"}>Team</Label>
          <Select value={formData.team} onValueChange={(value) => onFormDataChange({...formData, team: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select a team" />
            </SelectTrigger>
            <SelectContent>
              {TEAMS.map((team) => (
                <SelectItem key={team} value={team}>{team}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Status field - Only show in edit mode */}
        {isEdit && editingProject && onEditingProjectChange && (
          <div>
            <Label htmlFor="editStatus">Status</Label>
            <Select 
              value={editingProject.status || 'in-progress'} 
              onValueChange={(value) => onEditingProjectChange({
                ...editingProject, 
                status: value as 'in-progress' | 'completed'
              })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      
      {/* Task Management Section */}
      <div>
        <Label>Tasks</Label>
        <div className="space-y-2">
          {/* Task Input and Add Button */}
          <div className="flex gap-2">
            <Select value={taskInput} onValueChange={onTaskInputChange}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select a task" />
              </SelectTrigger>
              <SelectContent>
                {AVAILABLE_TASKS.map((task) => (
                  <SelectItem key={task} value={task}>{task}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" onClick={onAddTask} variant="outline">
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
                >
                  {task} ×
                </Badge>
              ))
            ) : (
              <span className="text-sm text-gray-500">No tasks added yet</span>
            )}
          </div>
        </div>
      </div>
      
      {/* Form Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
          {isEdit ? 'Update Project' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm; 