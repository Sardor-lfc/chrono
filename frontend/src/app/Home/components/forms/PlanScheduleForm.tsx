"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { PlanScheduleFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { TextArea } from "./FormInputs";

// form for creating a schedule plan
// just a simple description of what you plan to do

interface PlanScheduleFormProps {
  onClose: () => void;
  onSubmit: (data: PlanScheduleFormData) => void;
}

export const PlanScheduleForm = ({
  onClose,
  onSubmit
}: PlanScheduleFormProps) => {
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
      <FormHeader icon={CalendarIcon} title="Add Plan Schedule" onClose={onClose} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <TextArea
          label="Schedule Description"
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder="Describe your schedule plan in detail..."
          rows={6}
        />

        <FormButtons
          onCancel={onClose}
          submitText="Add Plan Schedule"
          submitIcon={CalendarIcon}
        />
      </form>
    </FormWrapper>
  );
};
