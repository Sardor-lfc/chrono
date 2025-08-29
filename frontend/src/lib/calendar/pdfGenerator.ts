import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';
import { 
  ActivityFormData, 
  ClientEntryFormData, 
  EntryFormData, 
  TaskEntryFormData, 
  SessionFormData 
} from '@/types/calendar-types';
import { calculateDuration, formatDuration } from './calendarUtils';

// jsPDF autoTable is imported separately

export interface DayData {
  date: string;
  activities: ActivityFormData[];
  clientEntries: ClientEntryFormData[];
  projectEntries: EntryFormData[];
  taskEntries: TaskEntryFormData[];
  sessions: SessionFormData[];
}

export const generateDailyReport = (dayData: DayData): void => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  let yPosition = 20;

  // Header
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Daily Activity Report', pageWidth / 2, yPosition, { align: 'center' });
  
  yPosition += 10;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${dayData.date}`, pageWidth / 2, yPosition, { align: 'center' });
  
  yPosition += 20;

  // Summary Statistics
  const totalActivities = dayData.activities.length;
  const totalClients = dayData.clientEntries.length;
  const totalProjects = dayData.projectEntries.length;
  const totalTasks = dayData.taskEntries.length;
  const totalSessions = dayData.sessions.length;

  // Calculate total time spent
  let totalMinutes = 0;
  [...dayData.activities, ...dayData.clientEntries, ...dayData.projectEntries, ...dayData.taskEntries, ...dayData.sessions]
    .forEach(entry => {
      if (entry.startTime && entry.endTime) {
        totalMinutes += calculateDuration(entry.startTime, entry.endTime);
      }
    });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Summary', 14, yPosition);
  yPosition += 10;

  doc.setFont('helvetica', 'normal');
  doc.text(`Total Entries: ${totalActivities + totalClients + totalProjects + totalTasks + totalSessions}`, 14, yPosition);
  yPosition += 6;
  doc.text(`Total Time Tracked: ${formatDuration(totalMinutes)}`, 14, yPosition);
  yPosition += 6;
  doc.text(`Activities: ${totalActivities} | Clients: ${totalClients} | Projects: ${totalProjects} | Tasks: ${totalTasks} | Sessions: ${totalSessions}`, 14, yPosition);
  yPosition += 15;

  // Activities Section
  if (dayData.activities.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.text('Activities', 14, yPosition);
    yPosition += 10;

    const activityData = dayData.activities.map(activity => [
      activity.startTime,
      activity.endTime,
      activity.category,
      formatDuration(calculateDuration(activity.startTime, activity.endTime))
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Start Time', 'End Time', 'Category', 'Duration']],
      body: activityData,
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] },
      margin: { left: 14, right: 14 },
    });

    yPosition = (doc as any).lastAutoTable.finalY + 15;
  }

  // Client Entries Section
  if (dayData.clientEntries.length > 0) {
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('Client Meetings', 14, yPosition);
    yPosition += 10;

    const clientData = dayData.clientEntries.map(client => [
      client.startTime,
      client.endTime,
      client.client,
      client.description,
      formatDuration(calculateDuration(client.startTime, client.endTime))
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Start Time', 'End Time', 'Client', 'Description', 'Duration']],
      body: clientData,
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] },
      margin: { left: 14, right: 14 },
      columnStyles: {
        3: { cellWidth: 60 }
      }
    });

    yPosition = (doc as any).lastAutoTable.finalY + 15;
  }

  // Project Entries Section
  if (dayData.projectEntries.length > 0) {
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('Project Work', 14, yPosition);
    yPosition += 10;

    const projectData = dayData.projectEntries.map(project => [
      project.startTime,
      project.endTime,
      project.project,
      project.description,
      formatDuration(calculateDuration(project.startTime, project.endTime))
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Start Time', 'End Time', 'Project', 'Description', 'Duration']],
      body: projectData,
      theme: 'grid',
      headStyles: { fillColor: [139, 92, 246] },
      margin: { left: 14, right: 14 },
      columnStyles: {
        3: { cellWidth: 60 }
      }
    });

    yPosition = (doc as any).lastAutoTable.finalY + 15;
  }

  // Task Entries Section
  if (dayData.taskEntries.length > 0) {
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('Tasks', 14, yPosition);
    yPosition += 10;

    const taskData = dayData.taskEntries.map(task => [
      task.startTime,
      task.endTime,
      task.taskName,
      task.description,
      formatDuration(calculateDuration(task.startTime, task.endTime))
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Start Time', 'End Time', 'Task', 'Description', 'Duration']],
      body: taskData,
      theme: 'grid',
      headStyles: { fillColor: [245, 158, 11] },
      margin: { left: 14, right: 14 },
      columnStyles: {
        3: { cellWidth: 60 }
      }
    });

    yPosition = (doc as any).lastAutoTable.finalY + 15;
  }

  // Sessions Section
  if (dayData.sessions.length > 0) {
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('Sessions', 14, yPosition);
    yPosition += 10;

    const sessionData = dayData.sessions.map(session => [
      session.startTime,
      session.endTime,
      session.type,
      formatDuration(calculateDuration(session.startTime, session.endTime))
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Start Time', 'End Time', 'Type', 'Duration']],
      body: sessionData,
      theme: 'grid',
      headStyles: { fillColor: [239, 68, 68] },
      margin: { left: 14, right: 14 },
    });
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Generated on ${format(new Date(), 'PPpp')} - Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    );
  }

  // Save the PDF
  const fileName = `daily-report-${dayData.date}.pdf`;
  doc.save(fileName);
};

export const getAvailableReportDates = (
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
): string[] => {
  const dates = new Set<string>();
  const today = format(new Date(), 'yyyy-MM-dd');
  
  // Check if there's any data for today
  const hasDataToday = activities.length > 0 || clientEntries.length > 0 || 
                      projectEntries.length > 0 || taskEntries.length > 0 || 
                      sessions.length > 0;
  
  if (hasDataToday) {
    dates.add(today);
  }

  // For now, we'll only show today's data since we don't have historical date tracking
  // In a real app, you'd track creation dates for each entry
  
  return Array.from(dates).sort().reverse(); // Most recent first
};

export const getDayData = (
  date: string,
  activities: ActivityFormData[],
  clientEntries: ClientEntryFormData[],
  projectEntries: EntryFormData[],
  taskEntries: TaskEntryFormData[],
  sessions: SessionFormData[]
): DayData => {
  // For now, return all data for the selected date
  // In a real app, you'd filter by the actual creation date of each entry
  return {
    date,
    activities,
    clientEntries,
    projectEntries,
    taskEntries,
    sessions
  };
}; 