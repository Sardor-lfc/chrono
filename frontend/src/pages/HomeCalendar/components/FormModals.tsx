"use client";

import React from 'react';
import {
  ActivityForm,
  ProjectEntryForm,
  ClientEntryForm,
  TaskEntryForm,
  SessionForm,
  PlannedSessionForm,
  PlanScheduleForm
} from "@/components/calendar/FormsCollection";
import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData
} from "@/types/calendar-types";

interface FormModalsProps {
  // Form visibility states
  showActivityForm: boolean;
  showProjectForm: boolean;
  showClientForm: boolean;
  showTaskForm: boolean;
  showSessionForm: boolean;
  showPlannedSessionForm: boolean;
  showPlanScheduleForm: boolean;
  
  // Editing states
  editingActivity: ActivityFormData | null;
  editingClient: ClientEntryFormData | null;
  editingProject: EntryFormData | null;
  editingTask: TaskEntryFormData | null;
  editingSession: SessionFormData | null;
  
  // Event handlers
  onCloseActivityForm: () => void;
  onCloseProjectForm: () => void;
  onCloseClientForm: () => void;
  onCloseTaskForm: () => void;
  onCloseSessionForm: () => void;
  onClosePlannedSessionForm: () => void;
  onClosePlanScheduleForm: () => void;
  
  // Submit handlers
  onActivitySubmit: (data: ActivityFormData) => void;
  onProjectSubmit: (data: EntryFormData) => void;
  onClientSubmit: (data: ClientEntryFormData) => void;
  onTaskSubmit: (data: TaskEntryFormData) => void;
  onSessionSubmit: (data: SessionFormData) => void;
  onPlannedSessionSubmit: (data: PlannedSessionFormData) => void;
  onPlanScheduleSubmit: (data: PlanScheduleFormData) => void;
}

export default function FormModals({
  // Form visibility states
  showActivityForm,
  showProjectForm,
  showClientForm,
  showTaskForm,
  showSessionForm,
  showPlannedSessionForm,
  showPlanScheduleForm,
  
  // Editing states
  editingActivity,
  editingClient,
  editingProject,
  editingTask,
  editingSession,
  
  // Event handlers
  onCloseActivityForm,
  onCloseProjectForm,
  onCloseClientForm,
  onCloseTaskForm,
  onCloseSessionForm,
  onClosePlannedSessionForm,
  onClosePlanScheduleForm,
  
  // Submit handlers
  onActivitySubmit,
  onProjectSubmit,
  onClientSubmit,
  onTaskSubmit,
  onSessionSubmit,
  onPlannedSessionSubmit,
  onPlanScheduleSubmit
}: FormModalsProps) {
  return (
    <>
      {/* Activity Form Modal */}
      {showActivityForm && (
        <ActivityForm 
          onClose={onCloseActivityForm} 
          onSubmit={onActivitySubmit}
          editingActivity={editingActivity}
        />
      )}
      
      {/* Project Form Modal */}
      {showProjectForm && (
        <ProjectEntryForm 
          onClose={onCloseProjectForm} 
          onSubmit={onProjectSubmit}
          editingProject={editingProject}
        />
      )}
      
      {/* Client Form Modal */}
      {showClientForm && (
        <ClientEntryForm 
          onClose={onCloseClientForm} 
          onSubmit={onClientSubmit}
          editingClient={editingClient}
        />
      )}
      
      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskEntryForm 
          onClose={onCloseTaskForm} 
          onSubmit={onTaskSubmit}
          editingTask={editingTask}
        />
      )}
      
      {/* Session Form Modal */}
      {showSessionForm && (
        <SessionForm 
          onClose={onCloseSessionForm} 
          onSubmit={onSessionSubmit}
          editingSession={editingSession}
        />
      )}
      
      {/* Planned Session Form Modal */}
      {showPlannedSessionForm && (
        <PlannedSessionForm 
          onClose={onClosePlannedSessionForm} 
          onSubmit={onPlannedSessionSubmit}
        />
      )}
      
      {/* Plan Schedule Form Modal */}
      {showPlanScheduleForm && (
        <PlanScheduleForm 
          onClose={onClosePlanScheduleForm} 
          onSubmit={onPlanScheduleSubmit}
        />
      )}
    </>
  );
} 