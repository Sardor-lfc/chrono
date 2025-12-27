"use client";

import { useState } from "react";
import { Video } from "lucide-react";
import { PlannedSessionFormData } from "../../types";
import { SESSION_TYPES, PROJECTS, CLIENTS, TASKS } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { TimeInput, TextInput } from "./FormInputs";

// form for planning future sessions
// lets you set a title and time for upcoming meetings

interface PlannedSessionFormProps {
  onClose: () => void;
  onSubmit: (data: PlannedSessionFormData) => void;
}

export const PlannedSessionForm = ({
  onClose,
  onSubmit
}: PlannedSessionFormProps) => {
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
      <FormHeader icon={Video} title="Add Planned Session" onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-2.5">
        {/* time inputs side by side */}
        <div className="grid grid-cols-2 gap-2">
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
        </div>

        <TextInput
          label="Title"
          value={formData.title}
          onChange={(val) => setFormData({ ...formData, title: val })}
          placeholder="Enter session title..."
          required
        />

        <FormButtons
          onCancel={onClose}
          submitText="Add Planned Session"
          submitIcon={Video}
        />
      </form>
    </FormWrapper>
  );
};
