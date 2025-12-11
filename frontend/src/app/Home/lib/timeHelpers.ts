// Time helper functions for calendar calculations

export const timeStringToDate = (timeStr: string, baseDate: Date = new Date()) => {
  if (!timeStr || typeof timeStr !== 'string') {
    console.warn('Invalid timeStr provided to timeStringToDate:', timeStr);
    return baseDate;
  }

  if (!timeStr.includes(':')) {
    console.warn('Invalid time format provided to timeStringToDate:', timeStr);
    return baseDate;
  }

  const [hours, minutes] = timeStr.split(':').map(Number);

  if (isNaN(hours) || isNaN(minutes)) {
    console.warn('Invalid time values parsed from timeStringToDate:', timeStr);
    return baseDate;
  }

  const date = new Date(baseDate);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

export const calculateDuration = (startTime: string, endTime: string) => {
  if (!startTime || !endTime) {
    console.warn('Invalid time inputs to calculateDuration:', { startTime, endTime });
    return 0;
  }

  const start = timeStringToDate(startTime);
  const end = timeStringToDate(endTime);
  const duration = (end.getTime() - start.getTime()) / (1000 * 60);

  return Math.max(0, duration);
};

export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours} hr ${mins > 0 ? `${mins} min` : ''}`.trim();
  }
  return `${mins} min`;
};
