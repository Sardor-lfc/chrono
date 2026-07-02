import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { X, FileDown, Loader2 } from "lucide-react";
import { toast } from 'sonner';
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";
import { generateActivityReport } from "./pdfReport";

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
  const { t } = useTranslation();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerateReport = async () => {
    try {
      setIsGenerating(true);
      generateActivityReport({ activities, clientEntries, projectEntries, taskEntries, sessions });
      toast.success(t.home.pdf.success);

      setTimeout(() => {
        setIsGenerating(false);
        onClose();
      }, 500);
    } catch (err) {
      console.error('Error generating PDF:', err);
      setIsGenerating(false);
      toast.error(t.home.pdf.failed);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div
        className="rounded-t-2xl sm:rounded-lg shadow-xl w-full max-w-md p-4 sm:p-6 transform transition-all"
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
              {t.home.pdf.generateReport}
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
            {t.home.pdf.generateDescription}
          </p>
          <div className="mt-3 text-sm" style={{ color: themeColors.secondary + 'CC' }}>
            <p>• {t.home.pdf.activitiesCount.replace('{count}', String(activities.length))}</p>
            <p>• {t.home.pdf.clientsCount.replace('{count}', String(clientEntries.length))}</p>
            <p>• {t.home.pdf.projectsCount.replace('{count}', String(projectEntries.length))}</p>
            <p>• {t.home.pdf.tasksCount.replace('{count}', String(taskEntries.length))}</p>
            <p>• {t.home.pdf.sessionsCount.replace('{count}', String(sessions.length))}</p>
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
            {t.home.modals.cancel}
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
                {t.home.pdf.generating}
              </>
            ) : (
              <>
                <FileDown className="h-4 w-4 mr-2" />
                {t.home.pdf.generate}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PDFReportsModal;
