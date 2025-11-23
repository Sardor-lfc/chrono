import { fetchCalendarData } from '@/lib/api';
import { mapBackendDataToCalendarFormat } from './dataMapper';

// gets calendar data from API and converts it to the format we need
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