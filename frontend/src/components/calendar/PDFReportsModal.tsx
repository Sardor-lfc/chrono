import React from 'react';
import { Button } from "@/components/ui/button";
import { X, FileDown } from "lucide-react";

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
  if (!isOpen) return null;

  const handleGenerateReport = () => {
    // TODO: Implement PDF generation logic
    console.log('Generating PDF report with data:', {
      activities,
      clientEntries,
      projectEntries,
      taskEntries,
      sessions
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileDown className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Generate PDF Report</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-gray-100"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-600">Generate a comprehensive PDF report of your activities.</p>
          <div className="mt-3 text-sm text-gray-500">
            <p>• Activities: {activities.length}</p>
            <p>• Client Entries: {clientEntries.length}</p>
            <p>• Project Entries: {projectEntries.length}</p>
            <p>• Task Entries: {taskEntries.length}</p>
            <p>• Sessions: {sessions.length}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleGenerateReport} className="flex-1">
            <FileDown className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PDFReportsModal; 