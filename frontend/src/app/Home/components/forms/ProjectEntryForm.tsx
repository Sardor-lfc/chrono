"use client";

import { useState } from "react";
import { FolderKanban } from "lucide-react";
import { EntryFormData } from "../../types";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, TextArea, SelectWithCustomInput } from "./FormInputs";
import { useProjectOptions } from "./useFormData";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

interface ProjectEntryFormProps {
  onClose: () => void;
  onSubmit: (data: EntryFormData) => void;
  editingProject?: EntryFormData | null;
  selectedDate?: Date;
}

export const ProjectEntryForm = ({
  onClose,
  onSubmit,
  editingProject,
  selectedDate
}: ProjectEntryFormProps) => {
  const { t } = useTranslation();
  const { projects, loading } = useProjectOptions();

  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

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
  const title = isEditing ? t.home.forms.project.editTitle : t.home.forms.project.addTitle;
  const buttonText = isEditing ? t.home.forms.project.updateButton : t.home.forms.project.addButton;

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={FolderKanban} title={title} onClose={onClose} />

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
          label={t.home.forms.project.project}
          value={formData.project}
          onChange={(val) => setFormData({ ...formData, project: val })}
          options={projects}
          placeholder={t.home.forms.project.selectProject}
          customPlaceholder={t.home.forms.project.customProject}
          loading={loading}
        />

        <TextArea
          label={t.home.forms.common.description}
          value={formData.description}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder={t.home.forms.project.descriptionPlaceholder}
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
