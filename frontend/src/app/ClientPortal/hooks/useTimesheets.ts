import { useState, useEffect } from 'react';
import { Timesheet } from '../types';
import {
  fetchTimesheets as apiFetchTimesheets,
  createTimesheet as apiCreateTimesheet,
  updateTimesheetStatus as apiUpdateStatus,
  deleteTimesheet as apiDeleteTimesheet,
} from '@/lib/api/timesheets/timesheetsApi';

export const useTimesheets = () => {
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTimesheets = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiFetchTimesheets();
      setTimesheets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch timesheets');
    } finally {
      setLoading(false);
    }
  };

  const createTimesheet = async (timesheetData: Omit<Timesheet, 'id'>) => {
    try {
      const created = await apiCreateTimesheet(timesheetData);
      await fetchTimesheets();
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create timesheet');
      throw err;
    }
  };

  const updateTimesheetStatus = async (
    timesheetId: string,
    status: 'approved' | 'rejected' | 'pending'
  ) => {
    try {
      await apiUpdateStatus(timesheetId, status);
      await fetchTimesheets();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update timesheet status');
      throw err;
    }
  };

  const deleteTimesheet = async (timesheetId: string) => {
    try {
      await apiDeleteTimesheet(timesheetId);
      await fetchTimesheets();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete timesheet');
      throw err;
    }
  };

  useEffect(() => {
    fetchTimesheets();
  }, []);

  return {
    timesheets,
    loading,
    error,
    fetchTimesheets,
    createTimesheet,
    updateTimesheetStatus,
    deleteTimesheet,
  };
};
