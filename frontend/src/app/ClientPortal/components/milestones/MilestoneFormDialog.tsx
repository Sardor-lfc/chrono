import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { CreateMilestoneRequest } from '@/types/milestone'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  formData: CreateMilestoneRequest
  onChange: (data: CreateMilestoneRequest) => void
  onSubmit: (e: React.FormEvent) => void
  submitLabel: string
  primaryColor: string
}

export default function MilestoneFormDialog({
  open,
  onOpenChange,
  title,
  formData,
  onChange,
  onSubmit,
  submitLabel,
  primaryColor,
}: Props) {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">{t.clientPortal.milestones.milestoneTitle}</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => onChange({ ...formData, title: e.target.value })}
              placeholder={t.clientPortal.milestones.titlePlaceholder}
              required
            />
          </div>
          <div>
            <Label htmlFor="description">{t.clientPortal.milestones.milestoneDescription}</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => onChange({ ...formData, description: e.target.value })}
              placeholder={t.clientPortal.milestones.descriptionPlaceholder}
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="dueDate">{t.clientPortal.milestones.dueDate}</Label>
            <Input
              id="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={(e) => onChange({ ...formData, dueDate: e.target.value })}
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t.clientPortal.milestones.cancel}
            </Button>
            <Button type="submit" style={{ backgroundColor: primaryColor, color: '#fff' }}>
              {submitLabel}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
