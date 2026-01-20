"use client";

import { useState } from "react";
import { Video } from "lucide-react";
import { SessionFormData } from "../../types";
import { SESSION_TYPES } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, SelectWithCustomInput } from "./FormInputs";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface SessionFormProps {
  onClose: () => void;
  onSubmit: (data: SessionFormData) => void;
  editingSession?: SessionFormData | null;
  selectedDate?: Date;
}

export const SessionForm = ({
  onClose,
  onSubmit,
  editingSession,
  selectedDate
}: SessionFormProps) => {
  const { t } = useTranslation();

  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<SessionFormData>({
    id: editingSession?.id,
    entryDate: editingSession?.entryDate || getDefaultDate(),
    startTime: editingSession?.startTime || '',
    endTime: editingSession?.endTime || '',
    type: editingSession?.type || SESSION_TYPES[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingSession;
  const title = isEditing ? t.home.forms.session.editTitle : t.home.forms.session.addTitle;
  const buttonText = isEditing ? t.home.forms.session.updateButton : t.home.forms.session.addButton;

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Video} title={title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <DateInput
          label={t.home.forms.common.date}
          value={formData.entryDate}
          onChange={(val) => setFormData({ ...formData, entryDate: val })}
        />

        <TimeInput
          label={t.home.forms.common.startTime}
          value={formData.startTime}
          onChange={(val) => setFormData({ ...formData, startTime: val })}
        />

        <TimeInput
          label={t.home.forms.common.endTime}
          value={formData.endTime}
          onChange={(val) => setFormData({ ...formData, endTime: val })}
        />

        <SelectWithCustomInput
          label={t.home.forms.session.sessionType}
          value={formData.type}
          onChange={(val) => setFormData({ ...formData, type: val })}
          options={SESSION_TYPES}
          placeholder={t.home.forms.session.selectSessionType}
          customPlaceholder={t.home.forms.session.customSessionType}
        />

        <FormButtons
          onCancel={onClose}
          submitText={buttonText}
          submitIcon={Video}
        />
      </form>
    </FormWrapper>
  );
};
