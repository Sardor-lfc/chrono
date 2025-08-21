"use client";

import React, { useEffect } from 'react';
import { refreshClientNames } from "@/lib/calendar/constants";
import {
  ActivityFormData,
  EntryFormData,
  ClientEntryFormData,
  TaskEntryFormData,
  SessionFormData
} from "@/types/calendar-types";

interface DataManagerProps {
  // State setters
  setActivities: React.Dispatch<React.SetStateAction<ActivityFormData[]>>;
  setClientEntries: React.Dispatch<React.SetStateAction<ClientEntryFormData[]>>;
  setProjectEntries: React.Dispatch<React.SetStateAction<EntryFormData[]>>;
  setTaskEntries: React.Dispatch<React.SetStateAction<TaskEntryFormData[]>>;
  setSessions: React.Dispatch<React.SetStateAction<SessionFormData[]>>;
  
  // CRUD handlers
  onActivitySubmit: (data: ActivityFormData) => Promise<void>;
  onClientSubmit: (data: ClientEntryFormData) => Promise<void>;
  onProjectSubmit: (data: EntryFormData) => Promise<void>;
  onTaskSubmit: (data: TaskEntryFormData) => Promise<void>;
  onSessionSubmit: (data: SessionFormData) => Promise<void>;
  onDeleteActivity: (id: number) => Promise<void>;
  onDeleteClient: (id: number) => Promise<void>;
  onDeleteProject: (id: number) => Promise<void>;
  onDeleteTask: (id: number) => Promise<void>;
  onDeleteSession: (id: number) => Promise<void>;
}

export default function DataManager({
  setActivities,
  setClientEntries,
  setProjectEntries,
  setTaskEntries,
  setSessions,
  onActivitySubmit,
  onClientSubmit,
  onProjectSubmit,
  onTaskSubmit,
  onSessionSubmit,
  onDeleteActivity,
  onDeleteClient,
  onDeleteProject,
  onDeleteTask,
  onDeleteSession
}: DataManagerProps) {
  
  // Fetch data from backend on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, activitiesRes, clientsRes, tasksRes, sessionsRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activities`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/clients`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sessions`)
        ]);

        if (projectsRes.ok) setProjectEntries(await projectsRes.json());
        if (activitiesRes.ok) setActivities(await activitiesRes.json());
        if (clientsRes.ok) {
          const clientsData = await clientsRes.json();
          // Transform ClientEntryDTO to ClientEntryFormData
          const transformedClients = clientsData.map((client: any) => ({
            id: client.id,
            startTime: client.startTime,
            endTime: client.endTime,
            client: client.clientName || 'Unnamed Client', // Map clientName to client
            description: client.description || ''
          }));
          setClientEntries(transformedClients);
        }
        if (tasksRes.ok) setTaskEntries(await tasksRes.json());
        if (sessionsRes.ok) setSessions(await sessionsRes.json());
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [setActivities, setClientEntries, setProjectEntries, setTaskEntries, setSessions]);

  // Enhanced CRUD operations with better error handling
  const handleActivitySubmit = async (data: ActivityFormData) => {
    try {
      await onActivitySubmit(data);
    } catch (error) {
      console.error('Error handling activity submit:', error);
    }
  };

  const handleClientSubmit = async (data: ClientEntryFormData) => {
    try {
      await onClientSubmit(data);
      // Refresh client names after successful submission
      await refreshClientNames();
    } catch (error) {
      console.error('Error handling client submit:', error);
    }
  };

  const handleProjectSubmit = async (data: EntryFormData) => {
    try {
      await onProjectSubmit(data);
    } catch (error) {
      console.error('Error handling project submit:', error);
    }
  };

  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      await onTaskSubmit(data);
    } catch (error) {
      console.error('Error handling task submit:', error);
    }
  };

  const handleSessionSubmit = async (data: SessionFormData) => {
    try {
      await onSessionSubmit(data);
    } catch (error) {
      console.error('Error handling session submit:', error);
    }
  };

  const handleDeleteActivity = async (id: number) => {
    try {
      await onDeleteActivity(id);
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  const handleDeleteClient = async (id: number) => {
    try {
      await onDeleteClient(id);
    } catch (error) {
      console.error('Error deleting client:', error);
    }
  };

  const handleDeleteProject = async (id: number) => {
    try {
      await onDeleteProject(id);
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await onDeleteTask(id);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleDeleteSession = async (id: number) => {
    try {
      await onDeleteSession(id);
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  return {
    handleActivitySubmit,
    handleClientSubmit,
    handleProjectSubmit,
    handleTaskSubmit,
    handleSessionSubmit,
    handleDeleteActivity,
    handleDeleteClient,
    handleDeleteProject,
    handleDeleteTask,
    handleDeleteSession
  };
} 