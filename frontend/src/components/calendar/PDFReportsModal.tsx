import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { X, FileDown, Loader2 } from "lucide-react";
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useTheme } from "@/contexts/ThemeContext";

interface PDFReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activities?: any[];
  clientEntries?: any[];
  projectEntries?: any[];
  taskEntries?: any[];
  sessions?: any[];
}

const PDFReportsModal: React.FC<PDFReportsModalProps> = ({
  isOpen,
  onClose,
  activities = [],
  clientEntries = [],
  projectEntries = [],
  taskEntries = [],
  sessions = []
}) => {
  const { themeColors } = useTheme();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerateReport = async () => {
    try {
      setIsGenerating(true);

      // Create new PDF document
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      let yPosition = 20;

      // Add title
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('Activity Report', pageWidth / 2, yPosition, { align: 'center' });

      // Add generation date
      yPosition += 10;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      doc.text(`Generated on: ${currentDate}`, pageWidth / 2, yPosition, { align: 'center' });

      yPosition += 15;

      // Summary section
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Summary', 14, yPosition);
      yPosition += 7;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Total Activities: ${activities.length}`, 14, yPosition);
      yPosition += 5;
      doc.text(`Total Clients: ${clientEntries.length}`, 14, yPosition);
      yPosition += 5;
      doc.text(`Total Projects: ${projectEntries.length}`, 14, yPosition);
      yPosition += 5;
      doc.text(`Total Tasks: ${taskEntries.length}`, 14, yPosition);
      yPosition += 5;
      doc.text(`Total Sessions: ${sessions.length}`, 14, yPosition);
      yPosition += 12;

      // Activities section
      if (activities.length > 0) {
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Activities', 14, yPosition);
        yPosition += 7;

        const activityData = activities.map(activity => [
          activity.name || 'N/A',
          activity.project || 'N/A',
          activity.startTime || 'N/A',
          activity.endTime || 'N/A',
          activity.duration ? `${activity.duration} hrs` : 'N/A'
        ]);

        autoTable(doc, {
          startY: yPosition,
          head: [['Activity', 'Project', 'Start Time', 'End Time', 'Duration']],
          body: activityData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          styles: { fontSize: 9 },
          margin: { left: 14, right: 14 }
        });

        yPosition = (doc as any).lastAutoTable.finalY + 10;
      }

      // Client Entries section
      if (clientEntries.length > 0) {
        // Add new page if needed
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Client Entries', 14, yPosition);
        yPosition += 7;

        const clientData = clientEntries.map(client => [
          client.clientName || 'N/A',
          client.maxHours ? `${client.maxHours} hrs` : 'N/A',
          client.hourlyRate ? `$${client.hourlyRate}` : 'N/A',
          client.team || 'N/A',
          client.status || 'N/A'
        ]);

        autoTable(doc, {
          startY: yPosition,
          head: [['Client Name', 'Max Hours', 'Hourly Rate', 'Team', 'Status']],
          body: clientData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          styles: { fontSize: 9 },
          margin: { left: 14, right: 14 }
        });

        yPosition = (doc as any).lastAutoTable.finalY + 10;
      }

      // Project Entries section
      if (projectEntries.length > 0) {
        // Add new page if needed
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Project Entries', 14, yPosition);
        yPosition += 7;

        const projectData = projectEntries.map(project => [
          project.name || 'N/A',
          project.client || 'N/A',
          project.budgetHours ? `${project.budgetHours} hrs` : 'N/A',
          project.timeSpent ? `${project.timeSpent} hrs` : 'N/A',
          project.status || 'N/A'
        ]);

        autoTable(doc, {
          startY: yPosition,
          head: [['Project Name', 'Client', 'Budget', 'Time Spent', 'Status']],
          body: projectData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          styles: { fontSize: 9 },
          margin: { left: 14, right: 14 }
        });

        yPosition = (doc as any).lastAutoTable.finalY + 10;
      }

      // Task Entries section
      if (taskEntries.length > 0) {
        // Add new page if needed
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Task Entries', 14, yPosition);
        yPosition += 7;

        const taskData = taskEntries.map(task => [
          task.taskName || 'N/A',
          task.project || 'N/A',
          task.budgetHours ? `${task.budgetHours} hrs` : 'N/A',
          task.team || 'N/A',
          task.status || 'N/A'
        ]);

        autoTable(doc, {
          startY: yPosition,
          head: [['Task Name', 'Project', 'Budget Hours', 'Team', 'Status']],
          body: taskData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          styles: { fontSize: 9 },
          margin: { left: 14, right: 14 }
        });

        yPosition = (doc as any).lastAutoTable.finalY + 10;
      }

      // Sessions section
      if (sessions.length > 0) {
        // Add new page if needed
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Sessions', 14, yPosition);
        yPosition += 7;

        const sessionData = sessions.map(session => [
          session.activity || 'N/A',
          session.startTime || 'N/A',
          session.endTime || 'N/A',
          session.duration ? `${session.duration} hrs` : 'N/A'
        ]);

        autoTable(doc, {
          startY: yPosition,
          head: [['Activity', 'Start Time', 'End Time', 'Duration']],
          body: sessionData,
          theme: 'striped',
          headStyles: { fillColor: [59, 130, 246] },
          styles: { fontSize: 9 },
          margin: { left: 14, right: 14 }
        });
      }

      // Generate filename with current date
      const fileName = `activity-report-${new Date().toISOString().split('T')[0]}.pdf`;

      // Save the PDF
      doc.save(fileName);
      toast.success('PDF report generated successfully.');

      // Close modal after successful generation
      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);

    } catch (error) {
      console.error('Error generating PDF:', error);
      setIsGenerating(false);
      toast.error('Failed to generate PDF report. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div
        className="rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all"
        style={{ backgroundColor: themeColors.background }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: themeColors.primary + '20' }}
            >
              <FileDown className="h-5 w-5" style={{ color: themeColors.primary }} />
            </div>
            <h2
              className="text-lg font-semibold"
              style={{ color: themeColors.primary }}
            >
              Generate PDF Report
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={onClose}
            style={{ color: themeColors.secondary }}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mb-6">
          <p style={{ color: themeColors.secondary }}>
            Generate a comprehensive PDF report of your activities.
          </p>
          <div className="mt-3 text-sm" style={{ color: themeColors.secondary + 'CC' }}>
            <p>• Activities: {activities.length}</p>
            <p>• Client Entries: {clientEntries.length}</p>
            <p>• Project Entries: {projectEntries.length}</p>
            <p>• Task Entries: {taskEntries.length}</p>
            <p>• Sessions: {sessions.length}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
            disabled={isGenerating}
            style={{
              borderColor: themeColors.secondary + '60',
              color: themeColors.secondary
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleGenerateReport}
            className="flex-1"
            disabled={isGenerating}
            style={{
              backgroundColor: themeColors.primary,
              color: '#FFFFFF'
            }}
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileDown className="h-4 w-4 mr-2" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PDFReportsModal; 