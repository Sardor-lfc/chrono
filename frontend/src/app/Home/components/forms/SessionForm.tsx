"use client";

import { useState } from "react";
import { Video } from "lucide-react";
import { SessionFormData } from "../../types";
import { SESSION_TYPES } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { TimeInput, SelectWithCustomInput } from "./FormInputs";

// form for logging sessions (like video calls, meetings)
// simple form with time and session type

interface SessionFormProps {
  onClose: () => void;
  onSubmit: (data: SessionFormData) => void;
  editingSession?: SessionFormData | null;
}

export const SessionForm = ({
  onClose,
  onSubmit,
  editingSession
}: SessionFormProps) => {
  // include id if editing so handler knows to update not create
  const [formData, setFormData] = useState<SessionFormData>({
    id: editingSession?.id,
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
  const title = isEditing ? 'Edit Session' : 'Add Session';
  const buttonText = isEditing ? 'Update Session' : 'Add Session';

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Video} title={title} onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-4">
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
          label="Session Type"
          value={formData.type}
          onChange={(val) => setFormData({ ...formData, type: val })}
          options={SESSION_TYPES}
          placeholder="Select a session type"
          customPlaceholder="Custom session type (optional)"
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
