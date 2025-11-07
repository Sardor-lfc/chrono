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
  // Form visibility states - tells us which forms to show
  showActivityForm,
  showProjectForm,
  showClientForm,
  showTaskForm,
  showSessionForm,
  showPlannedSessionForm,
  showPlanScheduleForm,

  // Editing states - contains data when editing existing items
  editingActivity,
  editingClient,
  editingProject,
  editingTask,
  editingSession,

  // Close handlers - called when user closes a form
  onCloseActivityForm,
  onCloseProjectForm,
  onCloseClientForm,
  onCloseTaskForm,
  onCloseSessionForm,
  onClosePlannedSessionForm,
  onClosePlanScheduleForm,

  // Submit handlers - called when user saves a form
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
      {/* Activity Form - for tracking time spent on activities */}
      {showActivityForm && (
        <ActivityForm
          onClose={onCloseActivityForm}
          onSubmit={onActivitySubmit}
          editingActivity={editingActivity}
        />
      )}

      {/* Project Form - for managing projects */}
      {showProjectForm && (
        <ProjectEntryForm
          onClose={onCloseProjectForm}
          onSubmit={onProjectSubmit}
          editingProject={editingProject}
        />
      )}

      {/* Client Form - for adding/editing client details */}
      {showClientForm && (
        <ClientEntryForm
          onClose={onCloseClientForm}
          onSubmit={onClientSubmit}
          editingClient={editingClient}
        />
      )}

      {/* Task Form - for creating/editing tasks */}
      {showTaskForm && (
        <TaskEntryForm
          onClose={onCloseTaskForm}
          onSubmit={onTaskSubmit}
          editingTask={editingTask}
        />
      )}

      {/* Session Form - for recording work sessions */}
      {showSessionForm && (
        <SessionForm
          onClose={onCloseSessionForm}
          onSubmit={onSessionSubmit}
          editingSession={editingSession}
        />
      )}

      {/* Planned Session Form - for scheduling future sessions */}
      {showPlannedSessionForm && (
        <PlannedSessionForm
          onClose={onClosePlannedSessionForm}
          onSubmit={onPlannedSessionSubmit}
        />
      )}

      {/* Plan Schedule Form - for creating recurring schedules */}
      {showPlanScheduleForm && (
        <PlanScheduleForm
          onClose={onClosePlanScheduleForm}
          onSubmit={onPlanScheduleSubmit}
        />
      )}
    </>
  );
} 