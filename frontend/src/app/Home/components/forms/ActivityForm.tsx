"use client";

import { useState } from "react";
import { Activity, Plus } from "lucide-react";
import { ActivityFormData } from "../../types";
import { ACTIVITY_CATEGORIES } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, SelectWithCustomInput } from "./FormInputs";

// form for adding/editing activities
// activities are simple time blocks with a category (like "Meeting" or "Coding")

interface ActivityFormProps {
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
  editingActivity?: ActivityFormData | null;
  selectedDate?: Date;  // the date currently selected on the calendar
}

export const ActivityForm = ({
  onClose,
  onSubmit,
  editingActivity,
  selectedDate
}: ActivityFormProps) => {
  // get default date: use selectedDate from calendar, or fall back to today
  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  // include id if editing so handler knows to update not create
  const [formData, setFormData] = useState<ActivityFormData>({
    id: editingActivity?.id,
    entryDate: editingActivity?.entryDate || getDefaultDate(),
    startTime: editingActivity?.startTime || '',
    endTime: editingActivity?.endTime || '',
    category: editingActivity?.category || ACTIVITY_CATEGORIES[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingActivity;
  const title = isEditing ? 'Edit Activity' : 'Add Activity';
  const buttonText = isEditing ? 'Update Activity' : 'Add Activity';

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Activity} title={title} onClose={onClose} />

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
          label="What are you going to do?"
          value={formData.category}
          onChange={(val) => setFormData({ ...formData, category: val })}
          options={ACTIVITY_CATEGORIES}
          placeholder="Select a category"
          customPlaceholder="Custom activity (optional)"
        />

        <FormButtons
          onCancel={onClose}
          submitText={buttonText}
          submitIcon={Plus}
        />
      </form>
    </FormWrapper>
  );
};
