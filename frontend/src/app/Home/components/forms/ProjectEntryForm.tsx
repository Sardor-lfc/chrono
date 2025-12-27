"use client";

import { useState } from "react";
import { FolderKanban } from "lucide-react";
import { EntryFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, TextArea, SelectWithCustomInput } from "./FormInputs";
import { useProjectOptions } from "./useFormData";

// form for logging time spent on a project
// user picks a project and describes what they did

interface ProjectEntryFormProps {
  onClose: () => void;
  onSubmit: (data: EntryFormData) => void;
  editingProject?: EntryFormData | null;
  selectedDate?: Date;  // the date currently selected on the calendar
}

export const ProjectEntryForm = ({
  onClose,
  onSubmit,
  editingProject,
  selectedDate
}: ProjectEntryFormProps) => {
  const { projects, loading } = useProjectOptions();

  // get default date: use selectedDate from calendar, or fall back to today
  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  // include id if we're editing so the handler knows to update not create
  const [formData, setFormData] = useState<EntryFormData>({
    id: editingProject?.id,
    entryDate: editingProject?.entryDate || getDefaultDate(),
    startTime: editingProject?.startTime || '',
    endTime: editingProject?.endTime || '',
    project: editingProject?.project || '',
    description: editingProject?.description || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingProject;
  const title = isEditing ? 'Edit Project Entry' : 'Add Project Entry';
  const buttonText = isEditing ? 'Update Project Entry' : 'Add Project Entry';

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={FolderKanban} title={title} onClose={onClose} />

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
          label="Project"
          value={formData.project}
          onChange={(val) => setFormData({ ...formData, project: val })}
          options={projects}
          placeholder="Select a project"
          customPlaceholder="Custom project name (optional)"
          loading={loading}
        />

        <TextArea
          label="Description"
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder="Describe the project task or activity..."
        />

        <FormButtons
          onCancel={onClose}
          submitText={buttonText}
          submitIcon={FolderKanban}
        />
      </form>
    </FormWrapper>
  );
};
