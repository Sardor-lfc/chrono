"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Trash2 } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ConfirmationDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  clientName: string
}

export default function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  clientName
}: ConfirmationDialogProps) {
  const { t } = useTranslation()
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-md"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2 text-red-600">
            <Trash2 className="h-5 w-5" />
            {title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2 sm:py-4">
          <div className="text-center">
            <p className="text-sm sm:text-base mb-2" style={{ color: subtextColor }}>{message}</p>
            <p className="font-semibold text-sm sm:text-base" style={{ color: textColor }}>
              {t.clientPortal.confirmDialog.client} {clientName}
            </p>
          </div>
          <div className="flex justify-center gap-3 sm:space-x-4">
            <Button variant="outline" onClick={onClose} size="sm">
              {t.clientPortal.confirmDialog.cancel}
            </Button>
            <Button
              variant="destructive"
              onClick={onConfirm}
              size="sm"
              className="bg-red-600 hover:bg-red-700"
            >
              {t.clientPortal.confirmDialog.deleteClient}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 