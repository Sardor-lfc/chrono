import { fetchCalendarData } from '@/lib/api';
import { mapBackendDataToCalendarFormat } from './dataMapper';

export async function fetchAndProcessCalendarData() {
  try {
    const rawData = await fetchCalendarData();
    const processedData = mapBackendDataToCalendarFormat(rawData);
    return processedData;
  } catch (error) {
    console.error('Error fetching calendar data:', error);
    throw error;
  }
}

export function getDefaultProductivityData() {
  return {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    focusHours: [0, 0, 0, 0],
    unfocusedHours: [0, 0, 0, 0]
  };
} 