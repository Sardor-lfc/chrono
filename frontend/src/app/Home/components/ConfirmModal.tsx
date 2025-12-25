"use client";

import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  type?: 'danger' | 'warning' | 'info';
}

// nice looking confirmation modal to replace ugly window.confirm
export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  type = 'danger'
}: ConfirmModalProps) {
  const { themeColors } = useTheme();

  if (!isOpen) return null;

  const getTypeColors = () => {
    switch (type) {
      case 'danger':
        return {
          icon: '#EF4444',
          iconBg: '#FEE2E2',
          button: '#EF4444',
          buttonHover: '#DC2626'
        };
      case 'warning':
        return {
          icon: '#F59E0B',
          iconBg: '#FEF3C7',
          button: '#F59E0B',
          buttonHover: '#D97706'
        };
      case 'info':
        return {
          icon: themeColors.primary,
          iconBg: themeColors.primary + '20',
          button: themeColors.primary,
          buttonHover: themeColors.primary
        };
      default:
        return {
          icon: '#EF4444',
          iconBg: '#FEE2E2',
          button: '#EF4444',
          buttonHover: '#DC2626'
        };
    }
  };

  const colors = getTypeColors();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* modal */}
      <div
        className="relative w-full max-w-md mx-4 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
        style={{ backgroundColor: themeColors.background }}
      >
        {/* close button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
          style={{ color: themeColors.secondary }}
        >
          <X className="h-5 w-5" />
        </button>

        {/* content */}
        <div className="p-6">
          {/* icon */}
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ backgroundColor: colors.iconBg }}
            >
              <AlertTriangle
                className="h-8 w-8"
                style={{ color: colors.icon }}
              />
            </div>
          </div>

          {/* title */}
          <h3
            className="text-xl font-semibold text-center mb-2"
            style={{ color: themeColors.primary }}
          >
            {title}
          </h3>

          {/* message */}
          <p
            className="text-center mb-6"
            style={{ color: themeColors.secondary }}
          >
            {message}
          </p>

          {/* buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1 py-2.5 rounded-xl font-medium transition-colors"
              style={{
                borderColor: themeColors.secondary + '40',
                color: themeColors.secondary
              }}
            >
              {cancelText}
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1 py-2.5 rounded-xl font-medium text-white transition-colors hover:opacity-90"
              style={{ backgroundColor: colors.button }}
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
