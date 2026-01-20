"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { PlanScheduleFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { TextArea } from "./FormInputs";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface PlanScheduleFormProps {
  onClose: () => void;
  onSubmit: (data: PlanScheduleFormData) => void;
}

export const PlanScheduleForm = ({
  onClose,
  onSubmit
}: PlanScheduleFormProps) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<PlanScheduleFormData>({
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={CalendarIcon} title={t.home.forms.planSchedule.title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <TextArea
          label={t.home.forms.planSchedule.scheduleDescription}
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder={t.home.forms.planSchedule.descriptionPlaceholder}
          rows={3}
        />

        <FormButtons
          onCancel={onClose}
          submitText={t.home.forms.planSchedule.addButton}
          submitIcon={CalendarIcon}
        />
      </form>
    </FormWrapper>
  );
};
