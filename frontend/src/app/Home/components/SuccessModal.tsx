import React from 'react';
import { Button } from "@/components/ui/button";
import { X, CheckCircle } from "lucide-react";
import { SuccessModalProps } from "../types";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, title, data }) => {
  const { themeColors } = useTheme();
  const { t } = useTranslation();

  if (!isOpen) return null;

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
              style={{ backgroundColor: themeColors.accent + '20' }}
            >
              <CheckCircle className="h-5 w-5" style={{ color: themeColors.accent }} />
            </div>
            <h2
              className="text-lg font-semibold"
              style={{ color: themeColors.primary }}
            >
              {title}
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
            {data?.message || t.home.modals.operationSuccess}
          </p>
          {data && (
            <div className="mt-3 text-sm space-y-2" style={{ color: themeColors.secondary + 'CC' }}>
              {data.timestamp && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">{t.home.modals.savedAt}</span>
                  <span>{new Date(data.timestamp).toLocaleString()}</span>
                </div>
              )}
              {data.id && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">{t.home.modals.id}</span>
                  <span>{data.id}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button
            onClick={onClose}
            className="px-6"
            style={{
              backgroundColor: themeColors.primary,
              color: '#FFFFFF'
            }}
          >
            {t.home.modals.ok}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
