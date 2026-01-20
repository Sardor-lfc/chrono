"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { ClientEntryFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, TextArea, SelectWithCustomInput } from "./FormInputs";
import { useClientOptions } from "./useFormData";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface ClientEntryFormProps {
  onClose: () => void;
  onSubmit: (data: ClientEntryFormData) => void;
  editingClient?: ClientEntryFormData | null;
  selectedDate?: Date;
}

export const ClientEntryForm = ({
  onClose,
  onSubmit,
  editingClient,
  selectedDate
}: ClientEntryFormProps) => {
  const { t } = useTranslation();
  const { clients, loading } = useClientOptions();

  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<ClientEntryFormData>({
    id: editingClient?.id,
    entryDate: editingClient?.entryDate || getDefaultDate(),
    startTime: editingClient?.startTime || '',
    endTime: editingClient?.endTime || '',
    client: editingClient?.client || '',
    description: editingClient?.description || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingClient;
  const title = isEditing ? t.home.forms.client.editTitle : t.home.forms.client.addTitle;
  const buttonText = isEditing ? t.home.forms.client.updateButton : t.home.forms.client.addButton;

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Users} title={title} onClose={onClose} />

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
          label={t.home.forms.client.client}
          value={formData.client}
          onChange={(val) => setFormData({ ...formData, client: val })}
          options={clients}
          placeholder={t.home.forms.client.selectClient}
          customPlaceholder={t.home.forms.client.customClient}
          loading={loading}
        />

        <TextArea
          label={t.home.forms.common.description}
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder={t.home.forms.client.descriptionPlaceholder}
        />

        <FormButtons
          onCancel={onClose}
          submitText={buttonText}
          submitIcon={Users}
        />
      </form>
    </FormWrapper>
  );
};
