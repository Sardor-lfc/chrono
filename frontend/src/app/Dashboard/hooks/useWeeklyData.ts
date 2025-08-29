import { useState, useEffect } from 'react';
import { fetchCalendarData } from '@/lib/api';
import { calculateWeeklyData } from '@/lib/calendar/calendarUtils';
import { WeeklyData } from '../types';
import { ActivityFormData, ClientEntryFormData, EntryFormData, TaskEntryFormData, SessionFormData } from '@/types/calendar-types';
import { ActivityDTO, ClientEntryDTO, ProjectEntryDTO, TaskEntryDTO } from '@/lib/api/shared/types';

function mapBackendDataToCalendarFormat(data: any) {
  const activities: ActivityFormData[] = data.activities.map((activity: ActivityDTO) => ({
    id: activity.id,
    startTime: activity.startTime,
    endTime: activity.endTime,
    category: activity.category
  }));

  const clients: ClientEntryFormData[] = data.clients.map((client: ClientEntryDTO) => ({
    id: client.id,
    startTime: client.startTime,
    endTime: client.endTime,
    client: client.clientName,
    description: client.description
  }));

  const projects: EntryFormData[] = data.projects.map((project: ProjectEntryDTO) => ({
    id: project.id,
    startTime: '',
    endTime: '',
    project: project.name,
    description: ''
  }));

  const tasks: TaskEntryFormData[] = data.tasks.map((task: TaskEntryDTO) => ({
    id: task.id,
    startTime: task.startTime || '',
    endTime: task.endTime || '',
    taskName: task.taskName,
    hoursToSpend: task.hoursToSpend || 0,
    budgetHours: task.budgetHours || 0,
    project: task.project || '',
    team: task.team || '',
    status: task.status || '',
    description: task.description || ''
  }));
  

  const sessions: SessionFormData[] = data.sessions.map((session: any) => ({
    id: session.id,
    startTime: session.startTime,
    endTime: session.endTime,
    type: session.type
  }));

  return { activities, clients, projects, tasks, sessions };
}

export function useWeeklyData() {
  const [weeklyData, setWeeklyData] = useState<WeeklyData>({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workTime: [0, 0, 0, 0, 0, 0, 0],
    freeTime: [24, 24, 24, 24, 24, 24, 24]
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await fetchCalendarData();
        
        const calendarData = mapBackendDataToCalendarFormat(data);
        
        const calculatedWeeklyData = calculateWeeklyData(
          calendarData.activities,
          calendarData.clients,
          calendarData.projects,
          calendarData.tasks,
          calendarData.sessions
        );
        
        setWeeklyData(calculatedWeeklyData);
      } catch (err) {
        console.error('Error fetching weekly data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch weekly data');
        
        setWeeklyData({
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          workTime: [0, 0, 0, 0, 0, 0, 0],
          freeTime: [24, 24, 24, 24, 24, 24, 24]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const refetch = () => {
    setLoading(true);
    setError(null);
    fetchCalendarData()
      .then((data) => {
        const calendarData = mapBackendDataToCalendarFormat(data);
        
        const calculatedWeeklyData = calculateWeeklyData(
          calendarData.activities,
          calendarData.clients,
          calendarData.projects,
          calendarData.tasks,
          calendarData.sessions
        );
        setWeeklyData(calculatedWeeklyData);
      })
      .catch((err) => {
        console.error('Error refetching weekly data:', err);
        setError(err instanceof Error ? err.message : 'Failed to refetch weekly data');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    weeklyData,
    loading,
    error,
    refetch
  };
} 