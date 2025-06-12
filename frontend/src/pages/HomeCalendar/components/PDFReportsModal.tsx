"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  X,
  Download,
  FileText,
  Calendar as CalendarIcon,
  Clock,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Activity
} from "lucide-react";
import { format, parseISO } from "date-fns";
import { 
  ActivityFormData, 
  ClientEntryFormData, 
  EntryFormData, 
  TaskEntryFormData, 
  SessionFormData 
} from "../types";
import { generateDailyReport, getAvailableReportDates, getDayData } from "../utils/pdfGenerator";
import { calculateDuration, formatDuration } from "../calendarUtils";

interface PDFReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activities: ActivityFormData[];
  clientEntries: ClientEntryFormData[];
  projectEntries: EntryFormData[];
  taskEntries: TaskEntryFormData[];
  sessions: SessionFormData[];
}

export const PDFReportsModal = ({
  isOpen,
  onClose,
  activities,
  clientEntries,
  projectEntries,
  taskEntries,
  sessions
}: PDFReportsModalProps) => {
  const [isGenerating, setIsGenerating] = useState<string | null>(null);

  if (!isOpen) return null;

  const availableDates = getAvailableReportDates(
    activities,
    clientEntries,
    projectEntries,
    taskEntries,
    sessions
  );

  const handleGenerateReport = async (date: string) => {
    setIsGenerating(date);
    
    try {
      const dayData = getDayData(
        date,
        activities,
        clientEntries,
        projectEntries,
        taskEntries,
        sessions
      );
      
      generateDailyReport(dayData);
    } catch (error) {
      console.error('Error generating PDF report:', error);
    } finally {
      setIsGenerating(null);
    }
  };

  const getDateStats = (date: string) => {
    const dayData = getDayData(
      date,
      activities,
      clientEntries,
      projectEntries,
      taskEntries,
      sessions
    );

    const totalEntries = dayData.activities.length + dayData.clientEntries.length + 
                        dayData.projectEntries.length + dayData.taskEntries.length + 
                        dayData.sessions.length;

    let totalMinutes = 0;
    [...dayData.activities, ...dayData.clientEntries, ...dayData.projectEntries, 
     ...dayData.taskEntries, ...dayData.sessions].forEach(entry => {
      if (entry.startTime && entry.endTime) {
        totalMinutes += calculateDuration(entry.startTime, entry.endTime);
      }
    });

    return {
      totalEntries,
      totalTime: formatDuration(totalMinutes),
      activities: dayData.activities.length,
      clients: dayData.clientEntries.length,
      projects: dayData.projectEntries.length,
      tasks: dayData.taskEntries.length,
      sessions: dayData.sessions.length
    };
  };

  const formatDateDisplay = (dateString: string) => {
    const date = parseISO(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return 'Today';
    } else if (format(date, 'yyyy-MM-dd') === format(yesterday, 'yyyy-MM-dd')) {
      return 'Yesterday';
    } else {
      return format(date, 'EEEE, MMMM d, yyyy');
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-xl">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Daily Reports</h2>
              <p className="text-sm text-gray-600">Download detailed PDF reports for each day</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-10 w-10 p-0 hover:bg-gray-100 rounded-full"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {availableDates.length === 0 ? (
            <div className="text-center py-12">
              <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Reports Available</h3>
              <p className="text-gray-600">Start adding activities, meetings, or tasks to generate your first daily report.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <CalendarIcon className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  {availableDates.length} report{availableDates.length !== 1 ? 's' : ''} available
                </span>
              </div>

              {availableDates.map((date) => {
                const stats = getDateStats(date);
                const isGeneratingThis = isGenerating === date;

                return (
                  <div 
                    key={date} 
                    className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <CalendarIcon className="h-5 w-5 text-blue-600" />
                          <h3 className="text-lg font-semibold text-gray-900">
                            {formatDateDisplay(date)}
                          </h3>
                          <span className="text-sm text-gray-500">({date})</span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.totalTime}</div>
                              <div className="text-xs text-gray-500">Total Time</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4 text-blue-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.activities}</div>
                              <div className="text-xs text-gray-500">Activities</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-emerald-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.clients}</div>
                              <div className="text-xs text-gray-500">Clients</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <FolderKanban className="h-4 w-4 text-purple-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.projects}</div>
                              <div className="text-xs text-gray-500">Projects</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <CheckSquare className="h-4 w-4 text-amber-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.tasks}</div>
                              <div className="text-xs text-gray-500">Tasks</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-rose-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-900">{stats.sessions}</div>
                              <div className="text-xs text-gray-500">Sessions</div>
                            </div>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600">
                          Total entries: <span className="font-medium">{stats.totalEntries}</span>
                        </div>
                      </div>

                      <div className="ml-6">
                        <Button
                          onClick={() => handleGenerateReport(date)}
                          disabled={isGeneratingThis}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                        >
                          {isGeneratingThis ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                              Generating...
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4" />
                              Download PDF
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Reports include all activities, meetings, projects, tasks, and sessions for each day
            </div>
            <Button
              variant="outline"
              onClick={onClose}
              className="px-6"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFReportsModal; 