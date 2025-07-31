"use client";

import { useState } from 'react';
import { View, Views } from "react-big-calendar";
import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "@/types/calendar-types";

export function useCalendarState() {
  // Calendar state
  const [selectedView, setSelectedView] = useState<View>(Views.DAY);
  const [date, setDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('Activity');
  const [useCreatedAtDate, setUseCreatedAtDate] = useState(true); // Always use createdAt date
  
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
  const [showTabPopup, setShowTabPopup] = useState(false);
  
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
    // Calendar state
    selectedView,
    setSelectedView,
    date,
    setDate,
    activeTab,
    setActiveTab,
    useCreatedAtDate,
    setUseCreatedAtDate,
    
    // Data state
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
    showTabPopup,
    setShowTabPopup,
    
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