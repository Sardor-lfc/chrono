"use client";

import { useState } from 'react';
import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "../types";

// manages all the state for the calendar component
// keeps things organized instead of having 20+ useState calls in Calendar.tsx
export function useCalendarState() {
  // which view is currently active (day/week/month)
  const [selectedView, setSelectedView] = useState<'day' | 'week' | 'month'>('week');
  const [date, setDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('Activity');

  // when true, events show on the day they were created
  // when false, events show on today
  const [useCreatedAtDate, setUseCreatedAtDate] = useState(true);

  // tracks if initial data is loading
  const [isLoading, setIsLoading] = useState(true);

  // Data state
  const [activities, setActivities] = useState<ActivityFormData[]>([]);
  const [clientEntries, setClientEntries] = useState<ClientEntryFormData[]>([]);
  const [projectEntries, setProjectEntries] = useState<EntryFormData[]>([]);
  const [taskEntries, setTaskEntries] = useState<TaskEntryFormData[]>([]);
  const [sessions, setSessions] = useState<SessionFormData[]>([]);

  // Form visibility state
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [showPlannedSessionForm, setShowPlannedSessionForm] = useState(false);
  const [showPlanScheduleForm, setShowPlanScheduleForm] = useState(false);

  // Editing state
  const [editingActivity, setEditingActivity] = useState<ActivityFormData | null>(null);
  const [editingClient, setEditingClient] = useState<ClientEntryFormData | null>(null);
  const [editingProject, setEditingProject] = useState<EntryFormData | null>(null);
  const [editingTask, setEditingTask] = useState<TaskEntryFormData | null>(null);
  const [editingSession, setEditingSession] = useState<SessionFormData | null>(null);

  // Modal state
  const [showPDFReports, setShowPDFReports] = useState(false);
  const [successModal, setSuccessModal] = useState<{
    isOpen: boolean;
    title: string;
    data: any;
  }>({
    isOpen: false,
    title: '',
    data: null,
  });

  return {
    // calendar view state
    selectedView,
    setSelectedView,
    date,
    setDate,
    activeTab,
    setActiveTab,
    useCreatedAtDate,
    setUseCreatedAtDate,
    isLoading,
    setIsLoading,

    // data from the backend
    activities,
    setActivities,
    clientEntries,
    setClientEntries,
    projectEntries,
    setProjectEntries,
    taskEntries,
    setTaskEntries,
    sessions,
    setSessions,

    // Form visibility state
    showActivityForm,
    setShowActivityForm,
    showProjectForm,
    setShowProjectForm,
    showClientForm,
    setShowClientForm,
    showTaskForm,
    setShowTaskForm,
    showSessionForm,
    setShowSessionForm,
    showPlannedSessionForm,
    setShowPlannedSessionForm,
    showPlanScheduleForm,
    setShowPlanScheduleForm,

    // Editing state
    editingActivity,
    setEditingActivity,
    editingClient,
    setEditingClient,
    editingProject,
    setEditingProject,
    editingTask,
    setEditingTask,
    editingSession,
    setEditingSession,

    // Modal state
    showPDFReports,
    setShowPDFReports,
    successModal,
    setSuccessModal,
  };
}
