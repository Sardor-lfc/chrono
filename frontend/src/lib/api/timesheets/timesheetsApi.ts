import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';
import { Timesheet } from '@/types/client';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface TimesheetApiResponse {
  id: number;
  week: string;
  projectName: string;
  totalHours: number;
  hourlyRate: number;
  status: string;
  submittedBy: string;
  breakdown: { date: string; hours: number; task: string }[];
}

function transformTimesheet(raw: TimesheetApiResponse): Timesheet {
  return {
    id: raw.id.toString(),
    week: raw.week,
    projectName: raw.projectName,
    totalHours: raw.totalHours,
    hourlyRate: raw.hourlyRate,
    status: raw.status as Timesheet['status'],
    submittedBy: raw.submittedBy,
    breakdown: (raw.breakdown || []).map(entry => ({
      date: entry.date,
      hours: entry.hours,
      task: entry.task,
    })),
  };
}

export async function fetchTimesheets(): Promise<Timesheet[]> {
  const data = await fetchGet<TimesheetApiResponse[]>(`${API_BASE}/api/timesheets`);
  return data.map(transformTimesheet);
}

export async function createTimesheet(
  timesheetData: Omit<Timesheet, 'id'>
): Promise<Timesheet> {
  const payload = {
    week: timesheetData.week,
    projectName: timesheetData.projectName,
    totalHours: timesheetData.totalHours,
    hourlyRate: timesheetData.hourlyRate,
    submittedBy: timesheetData.submittedBy,
    breakdown: timesheetData.breakdown,
  };
  const raw = await fetchPost<TimesheetApiResponse>(`${API_BASE}/api/timesheets`, payload);
  return transformTimesheet(raw);
}

export async function updateTimesheetStatus(
  timesheetId: string,
  status: 'approved' | 'rejected' | 'pending'
): Promise<void> {
  await fetchPut<void>(`${API_BASE}/api/timesheets/${timesheetId}/status`, { status });
}

export async function deleteTimesheet(timesheetId: string): Promise<void> {
  await fetchDelete<void>(`${API_BASE}/api/timesheets/${timesheetId}`);
}
