import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import type { Milestone } from '@/types/milestone'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  milestone: Milestone | null
  onConfirm: () => void
}

export default function MilestoneDeleteDialog({ open, onOpenChange, milestone, onConfirm }: Props) {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <Trash2 className="h-5 w-5" />
            {t.clientPortal.milestones.deleteMilestone}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-gray-600">
            {t.clientPortal.milestones.deleteConfirm}
          </p>
          {milestone && <p className="font-semibold">{milestone.title}</p>}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {t.clientPortal.milestones.cancel}
            </Button>
            <Button variant="destructive" onClick={onConfirm}>
              {t.clientPortal.milestones.delete}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
