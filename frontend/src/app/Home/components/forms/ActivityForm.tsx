"use client";

import { useState } from "react";
import { Activity, Plus } from "lucide-react";
import { ActivityFormData } from "../../types";
import { ACTIVITY_CATEGORIES } from "../../lib/constants";
import { FormWrapper } from "./FormWrapper";
import { FormHeader } from "./FormHeader";
import { FormButtons } from "./FormButtons";
import { DateInput, TimeInput, SelectWithCustomInput, SelectInput, ToggleInput, TextArea } from "./FormInputs";
import { useProjectOptions, useClientOptions } from "./useFormData";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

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
  const { t } = useTranslation();
  const { projects, loading: projectsLoading } = useProjectOptions();
  const { clients, loading: clientsLoading } = useClientOptions();

  const getDefaultDate = () => {
    const dateToUse = selectedDate || new Date();
    return dateToUse.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<ActivityFormData>({
    id: editingActivity?.id,
    entryDate: editingActivity?.entryDate || getDefaultDate(),
    startTime: editingActivity?.startTime || '',
    endTime: editingActivity?.endTime || '',
    category: editingActivity?.category || ACTIVITY_CATEGORIES[0],
    projectName: editingActivity?.projectName || '',
    clientName: editingActivity?.clientName || '',
    description: editingActivity?.description || '',
    billable: editingActivity?.billable ?? false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const isEditing = !!editingActivity?.id;
  const title = isEditing ? t.home.forms.activity.editTitle : t.home.forms.activity.addTitle;
  const buttonText = isEditing ? t.home.forms.activity.updateButton : t.home.forms.activity.addButton;

  return (
    <FormWrapper onClose={onClose}>
      <FormHeader icon={Activity} title={title} onClose={onClose} />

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
          label={t.home.forms.activity.whatToDo}
          value={formData.category}
          onChange={(val) => setFormData({ ...formData, category: val })}
          options={ACTIVITY_CATEGORIES}
          placeholder={t.home.forms.activity.selectCategory}
          customPlaceholder={t.home.forms.activity.customActivity}
        />

        <SelectInput
          label="Project"
          value={formData.projectName || ''}
          onChange={(val) => setFormData({ ...formData, projectName: val, billable: val ? true : formData.billable })}
          options={projects}
          placeholder={projectsLoading ? 'Loading projects...' : 'No project'}
          disabled={projectsLoading}
          hint="Attach a project so the hours can be invoiced later."
        />

        <SelectInput
          label="Client"
          value={formData.clientName || ''}
          onChange={(val) => setFormData({ ...formData, clientName: val })}
          options={clients}
          placeholder={clientsLoading ? 'Loading clients...' : "Use the project's client"}
          disabled={clientsLoading}
        />

        <TextArea
          label={t.home.forms.common.description}
          value={formData.description || ''}
          onChange={(val) => setFormData({ ...formData, description: val })}
          placeholder="What did you work on?"
          required={false}
        />

        <ToggleInput
          label="Billable"
          hint="Bills at the project or client rate. Only billable hours can go on an invoice."
          checked={!!formData.billable}
          onChange={(val) => setFormData({ ...formData, billable: val })}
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
