"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { ClientEntryFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, TextArea, SelectWithCustomInput } from "./FormInputs";
import { useClientOptions } from "./useFormData";

// form for logging time spent with a client
// used for client meetings, calls, etc.

interface ClientEntryFormProps {
  onClose: () => void;
  onSubmit: (data: ClientEntryFormData) => void;
  editingClient?: ClientEntryFormData | null;
  selectedDate?: Date;  // the date currently selected on the calendar
}

export const ClientEntryForm = ({
  onClose,
  onSubmit,
  editingClient,
  selectedDate
}: ClientEntryFormProps) => {
  const { clients, loading } = useClientOptions();

  // get default date: use selectedDate from calendar, or fall back to today
  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  // include id if we're editing so the handler knows to update not create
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
  const title = isEditing ? 'Edit Client Entry' : 'Add Client Entry';
  const buttonText = isEditing ? 'Update Client Entry' : 'Add Client Entry';

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Users} title={title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <DateInput
          label="Date"
          value={formData.entryDate}
          onChange={(val) => setFormData({ ...formData, entryDate: val })}
        />

        <TimeInput
          label="Start Time"
          value={formData.startTime}
          onChange={(val) => setFormData({ ...formData, startTime: val })}
        />

        <TimeInput
          label="End Time"
          value={formData.endTime}
          onChange={(val) => setFormData({ ...formData, endTime: val })}
        />

        <SelectWithCustomInput
          label="Client"
          value={formData.client}
          onChange={(val) => setFormData({ ...formData, client: val })}
          options={clients}
          placeholder="Select a client"
          customPlaceholder="Custom client name (optional)"
          loading={loading}
        />

        <TextArea
          label="Description"
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder="Describe the client meeting or call..."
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
