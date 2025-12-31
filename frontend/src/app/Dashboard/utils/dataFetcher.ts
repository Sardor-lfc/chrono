import { fetchCalendarData } from '@/lib/api';
import { mapBackendDataToCalendarFormat } from './dataMapper';

// default empty data structure when API fails
const EMPTY_DATA = {
  activities: [],
  clients: [],
  projects: [],
  tasks: [],
  sessions: [],
};

// gets calendar data from API and converts it to the format we need
export async function fetchAndProcessCalendarData() {
  try {
    const rawData = await fetchCalendarData();

    // handle empty or invalid response
    if (!rawData) {
      console.warn('No data returned from API, using empty defaults');
      return EMPTY_DATA;
    }

    const processedData = mapBackendDataToCalendarFormat(rawData);
    return processedData;
  } catch (error) {
    console.error('Error fetching calendar data:', error);

    // return empty data instead of throwing so charts can show empty state
    return EMPTY_DATA;
  }
} 