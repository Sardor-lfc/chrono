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
} from "./FormsCollection";
import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData,
  PlannedSessionFormData,
  PlanScheduleFormData
} from "../types";

interface FormModalsProps {
  showActivityForm: boolean;
  showProjectForm: boolean;
  showClientForm: boolean;
  showTaskForm: boolean;
  showSessionForm: boolean;
  showPlannedSessionForm: boolean;
  showPlanScheduleForm: boolean;

  // the currently selected date on the calendar - forms will use this as default
  selectedDate?: Date;

  editingActivity: ActivityFormData | null;
  editingClient: ClientEntryFormData | null;
  editingProject: EntryFormData | null;
  editingTask: TaskEntryFormData | null;
  editingSession: SessionFormData | null;

  onCloseActivityForm: () => void;
  onCloseProjectForm: () => void;
  onCloseClientForm: () => void;
  onCloseTaskForm: () => void;
  onCloseSessionForm: () => void;
  onClosePlannedSessionForm: () => void;
  onClosePlanScheduleForm: () => void;

  onActivitySubmit: (data: ActivityFormData) => void;
  onProjectSubmit: (data: EntryFormData) => void;
  onClientSubmit: (data: ClientEntryFormData) => void;
  onTaskSubmit: (data: TaskEntryFormData) => void;
  onSessionSubmit: (data: SessionFormData) => void;
  onPlannedSessionSubmit: (data: PlannedSessionFormData) => void;
  onPlanScheduleSubmit: (data: PlanScheduleFormData) => void;
}

export default function FormModals({
  showActivityForm,
  showProjectForm,
  showClientForm,
  showTaskForm,
  showSessionForm,
  showPlannedSessionForm,
  showPlanScheduleForm,

  selectedDate,

  editingActivity,
  editingClient,
  editingProject,
  editingTask,
  editingSession,

  onCloseActivityForm,
  onCloseProjectForm,
  onCloseClientForm,
  onCloseTaskForm,
  onCloseSessionForm,
  onClosePlannedSessionForm,
  onClosePlanScheduleForm,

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
      {showActivityForm && (
        <ActivityForm
          onClose={onCloseActivityForm}
          onSubmit={onActivitySubmit}
          editingActivity={editingActivity}
          selectedDate={selectedDate}
        />
      )}

      {showProjectForm && (
        <ProjectEntryForm
          onClose={onCloseProjectForm}
          onSubmit={onProjectSubmit}
          editingProject={editingProject}
          selectedDate={selectedDate}
        />
      )}

      {showClientForm && (
        <ClientEntryForm
          onClose={onCloseClientForm}
          onSubmit={onClientSubmit}
          editingClient={editingClient}
          selectedDate={selectedDate}
        />
      )}

      {showTaskForm && (
        <TaskEntryForm
          onClose={onCloseTaskForm}
          onSubmit={onTaskSubmit}
          editingTask={editingTask}
          selectedDate={selectedDate}
        />
      )}

      {showSessionForm && (
        <SessionForm
          onClose={onCloseSessionForm}
          onSubmit={onSessionSubmit}
          editingSession={editingSession}
          selectedDate={selectedDate}
        />
      )}

      {showPlannedSessionForm && (
        <PlannedSessionForm
          onClose={onClosePlannedSessionForm}
          onSubmit={onPlannedSessionSubmit}
        />
      )}

      {showPlanScheduleForm && (
        <PlanScheduleForm
          onClose={onClosePlanScheduleForm}
          onSubmit={onPlanScheduleSubmit}
        />
      )}
    </>
  );
}
