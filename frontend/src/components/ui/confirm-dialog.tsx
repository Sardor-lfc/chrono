'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Trash2 } from 'lucide-react';

interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  cardBg: string;
  border: string;
}

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void | boolean | Promise<void | boolean>;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
  itemName?: string;
  itemType?: string;
  themeColors?: ThemeColors;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  title = "Confirm Action",
  description = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = 'warning',
  isLoading = false,
  itemName,
  itemType = "item",
  themeColors
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const getIcon = () => {
    switch (variant) {
      case 'danger':
        return <Trash2 className="w-6 h-6 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-amber-600" />;
      default:
        return <AlertTriangle className="w-6 h-6 text-blue-600" />;
    }
  };

  const getButtonStyle = () => {
    switch (variant) {
      case 'danger':
        return 'bg-red-600 hover:bg-red-700 text-white';
      case 'warning':
        return 'bg-amber-600 hover:bg-amber-700 text-white';
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white';
    }
  };

  const handleConfirm = async () => {
    if (isProcessing || isLoading) {
      return;
    }

    let shouldClose = true;

    try {
      setIsProcessing(true);
      const result = await Promise.resolve(onConfirm());
      if (result === false) {
        shouldClose = false;
      }
    } catch (error) {
      console.error('ConfirmDialog onConfirm error', error);
      shouldClose = false;
    } finally {
      setIsProcessing(false);
      if (shouldClose) {
        onOpenChange(false);
      }
    }
  };

  const finalDescription = itemName 
    ? `${description.replace(/\{itemName\}/g, itemName).replace(/\{itemType\}/g, itemType)}`
    : description;

  const isBusy = isLoading || isProcessing;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[425px] transition-colors"
        style={
          themeColors
            ? {
                backgroundColor: themeColors.background,
                borderColor: themeColors.accent,
              }
            : {}
        }
      >
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-2">
            {getIcon()}
            <DialogTitle style={themeColors ? { color: themeColors.primary } : {}}>
              {title}
            </DialogTitle>
          </div>
          <DialogDescription style={themeColors ? { color: themeColors.secondary } : {}}>
            {finalDescription}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="sm:justify-start">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="mr-2"
            disabled={isBusy}
            style={themeColors ? { borderColor: themeColors.accent } : {}}
          >
            {cancelText}
          </Button>
          <Button
            onClick={handleConfirm}
            className={getButtonStyle()}
            disabled={isBusy}
          >
            {isBusy ? 'Processing...' : confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
