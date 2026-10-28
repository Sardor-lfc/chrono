"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Repeat, Plus, Pencil, Trash2, CalendarPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import {
  fetchTemplates,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  applyTemplate,
  type EntryTemplate,
  type EntryTemplateInput,
  type WeekDay,
} from "@/lib/api/templates/templatesApi";
import { ACTIVITY_CATEGORIES } from "../lib/constants";
import { FormWrapper, FormHeader, FormButtons, TextInput, TimeInput, SelectInput, SelectWithCustomInput, ToggleInput, useProjectOptions } from "./forms";

const DAYS: { id: WeekDay; short: string }[] = [
  { id: 'MONDAY', short: 'Mo' },
  { id: 'TUESDAY', short: 'Tu' },
  { id: 'WEDNESDAY', short: 'We' },
  { id: 'THURSDAY', short: 'Th' },
  { id: 'FRIDAY', short: 'Fr' },
  { id: 'SATURDAY', short: 'Sa' },
  { id: 'SUNDAY', short: 'Su' },
];

const EMPTY: EntryTemplateInput = {
  name: '',
  category: ACTIVITY_CATEGORIES[0],
  projectName: '',
  billable: false,
  startTime: '09:00',
  endTime: '09:30',
  repeatDays: [],
};

interface TemplatesModalProps {
  onClose: () => void;
  selectedDate: Date;
  onChanged: () => void;
}

export default function TemplatesModal({ onClose, selectedDate, onChanged }: TemplatesModalProps) {
  const { themeColors } = useTheme();
  const { projects, loading: projectsLoading } = useProjectOptions();
  const [templates, setTemplates] = useState<EntryTemplate[]>([]);
  const [form, setForm] = useState<EntryTemplateInput | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetchTemplates().then(setTemplates).catch(() => setTemplates([]));

  useEffect(() => {
    load();
  }, []);

  const dayLabel = format(selectedDate, 'EEE d MMM');

  const startNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY });
  };

  const startEdit = (tpl: EntryTemplate) => {
    const { id, ...rest } = tpl;
    setEditingId(id);
    setForm({ ...rest, projectName: rest.projectName || '' });
  };

  const toggleDay = (day: WeekDay) => {
    if (!form) return;
    const has = form.repeatDays.includes(day);
    setForm({ ...form, repeatDays: has ? form.repeatDays.filter(d => d !== day) : [...form.repeatDays, day] });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    const saved = await (editingId ? updateTemplate(editingId, form) : createTemplate(form)).catch(() => null);
    setSaving(false);
    if (!saved) return;

    toast.success(editingId ? 'Template updated' : 'Template saved');
    setForm(null);
    setEditingId(null);
    await load();
  };

  const handleApply = async (tpl: EntryTemplate) => {
    try {
      await applyTemplate(tpl.id, format(selectedDate, 'yyyy-MM-dd'));
      toast.success(`Added ${tpl.name} to ${dayLabel}`);
      onChanged();
    } catch {}
  };

  const handleDelete = async (tpl: EntryTemplate) => {
    if (!window.confirm(`Delete the "${tpl.name}" template? Entries already logged from it stay.`)) return;
    try {
      await deleteTemplate(tpl.id);
      await load();
    } catch {}
  };

  return (
    <FormWrapper onClose={onClose} maxWidth="max-w-lg">
      <FormHeader icon={Repeat} title="Templates" onClose={onClose} />

      {!form && (
        <div className="space-y-2">
          {templates.length === 0 && (
            <p className="text-sm py-2" style={{ color: themeColors.secondary }}>
              Save things you log often, like a daily standup, and add them with one click.
              Pick repeat days and Chrono logs them for you after they end.
            </p>
          )}

          {templates.map(tpl => (
            <div
              key={tpl.id}
              className="flex items-center justify-between gap-2 rounded-lg border p-2.5"
              style={{ borderColor: themeColors.secondary + '30' }}
            >
              <div className="min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: themeColors.primary }}>
                  {tpl.name}
                </div>
                <div className="text-xs" style={{ color: themeColors.secondary }}>
                  {tpl.startTime} - {tpl.endTime} · {tpl.category}
                  {tpl.projectName ? ` · ${tpl.projectName}` : ''}
                  {tpl.billable ? ' · billable' : ''}
                </div>
                {tpl.repeatDays.length > 0 && (
                  <div className="text-xs mt-0.5" style={{ color: themeColors.primary }}>
                    Repeats {DAYS.filter(d => tpl.repeatDays.includes(d.id)).map(d => d.short).join(' ')}
                  </div>
                )}
              </div>

              <div className="flex gap-1 flex-shrink-0">
                <Button size="sm" variant="outline" className="h-8 gap-1 text-xs" onClick={() => handleApply(tpl)} title={`Add to ${dayLabel}`}>
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{dayLabel}</span>
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => startEdit(tpl)} title="Edit">
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500" onClick={() => handleDelete(tpl)} title="Delete">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}

          <Button className="w-full gap-2 mt-2" onClick={startNew}>
            <Plus className="h-4 w-4" />
            New template
          </Button>
        </div>
      )}

      {form && (
        <form onSubmit={handleSave} className="space-y-2.5">
          <TextInput
            label="Name"
            value={form.name}
            onChange={val => setForm({ ...form, name: val })}
            placeholder="Daily standup"
          />

          <SelectWithCustomInput
            label="What is it"
            value={form.category}
            onChange={val => setForm({ ...form, category: val })}
            options={ACTIVITY_CATEGORIES}
            placeholder="Select a category"
            customPlaceholder="Custom category"
          />

          <div className="grid grid-cols-2 gap-2">
            <TimeInput label="Start" value={form.startTime} onChange={val => setForm({ ...form, startTime: val })} />
            <TimeInput label="End" value={form.endTime} onChange={val => setForm({ ...form, endTime: val })} />
          </div>

          <SelectInput
            label="Project"
            value={form.projectName || ''}
            onChange={val => setForm({ ...form, projectName: val, billable: val ? true : form.billable })}
            options={projects}
            placeholder={projectsLoading ? 'Loading projects...' : 'No project'}
            disabled={projectsLoading}
          />

          <ToggleInput
            label="Billable"
            checked={form.billable}
            onChange={val => setForm({ ...form, billable: val })}
          />

          <div className="space-y-1">
            <div className="text-xs font-medium" style={{ color: themeColors.secondary }}>
              Repeat on (optional)
            </div>
            <div className="flex gap-1">
              {DAYS.map(d => {
                const on = form.repeatDays.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDay(d.id)}
                    className="h-8 flex-1 rounded-md border text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: on ? themeColors.primary : 'transparent',
                      color: on ? '#FFFFFF' : themeColors.secondary,
                      borderColor: on ? themeColors.primary : themeColors.secondary + '40',
                    }}
                  >
                    {d.short}
                  </button>
                );
              })}
            </div>
            {form.repeatDays.length > 0 && (
              <p className="text-xs" style={{ color: themeColors.secondary + 'CC' }}>
                Logged automatically on these days once the end time passes, starting tomorrow.
              </p>
            )}
          </div>

          <FormButtons
            onCancel={() => setForm(null)}
            submitText={editingId ? 'Save changes' : 'Save template'}
            submitIcon={Repeat}
            isSubmitting={saving}
          />
        </form>
      )}
    </FormWrapper>
  );
}
