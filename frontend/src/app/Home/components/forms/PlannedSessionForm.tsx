"use client";

import { useState } from "react";
import { Video } from "lucide-react";
import { PlannedSessionFormData } from "../../types";
import { SESSION_TYPES, PROJECTS, CLIENTS, TASKS } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { TimeInput, TextInput } from "./FormInputs";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface PlannedSessionFormProps {
  onClose: () => void;
  onSubmit: (data: PlannedSessionFormData) => void;
}

export const PlannedSessionForm = ({
  onClose,
  onSubmit
}: PlannedSessionFormProps) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<PlannedSessionFormData>({
    startTime: '',
    endTime: '',
    type: SESSION_TYPES[0],
    title: '',
    project: PROJECTS[0],
    client: CLIENTS[0],
    task: TASKS[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <FormWrapper onClose={onClose} maxWidth="max-w-lg">
      <FormHeader icon={Video} title={t.home.forms.plannedSession.title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
        </div>

        <TextInput
          label={t.home.forms.plannedSession.sessionTitle}
          value={formData.title}
          onChange={(val) => setFormData({ ...formData, title: val })}
          placeholder={t.home.forms.plannedSession.titlePlaceholder}
          required
        />

        <FormButtons
          onCancel={onClose}
          submitText={t.home.forms.plannedSession.addButton}
          submitIcon={Video}
        />
      </form>
    </FormWrapper>
  );
};
