"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Link2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import {
  fetchCalendarFeeds,
  addCalendarFeed,
  removeCalendarFeed,
  type CalendarFeed,
} from "@/lib/api/calendarFeeds/calendarFeedsApi";
import { FormWrapper, FormHeader, FormButtons, TextInput } from "./forms";

interface CalendarFeedsModalProps {
  onClose: () => void;
  onChanged: () => void;
}

export default function CalendarFeedsModal({ onClose, onChanged }: CalendarFeedsModalProps) {
  const { themeColors } = useTheme();
  const [feeds, setFeeds] = useState<CalendarFeed[]>([]);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => fetchCalendarFeeds().then(setFeeds).catch(() => setFeeds([]));

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setSaving(true);
    const added = await addCalendarFeed(name.trim() || 'Calendar', url.trim()).catch(() => null);
    setSaving(false);
    if (!added) return;

    toast.success(`Connected ${added.name}`);
    setName('');
    setUrl('');
    await load();
    onChanged();
  };

  const handleRemove = async (feed: CalendarFeed) => {
    try {
      await removeCalendarFeed(feed.id);
      await load();
      onChanged();
    } catch {}
  };

  return (
    <FormWrapper onClose={onClose} maxWidth="max-w-lg">
      <FormHeader icon={CalendarDays} title="Connected calendars" onClose={onClose} />

      <p className="text-xs mb-3" style={{ color: themeColors.secondary }}>
        Your meetings show up as grey blocks on the calendar. Click one to log it as time.
        Chrono only reads the calendar, it never changes it.
      </p>

      {feeds.length > 0 && (
        <div className="space-y-2 mb-4">
          {feeds.map(feed => (
            <div
              key={feed.id}
              className="flex items-center justify-between rounded-lg border p-2.5"
              style={{ borderColor: themeColors.secondary + '30' }}
            >
              <div className="min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: themeColors.primary }}>{feed.name}</div>
                {feed.source && <div className="text-xs truncate" style={{ color: themeColors.secondary }}>{feed.source}</div>}
              </div>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500" onClick={() => handleRemove(feed)} title="Disconnect">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleAdd} className="space-y-2.5">
        <TextInput label="Name" value={name} onChange={setName} placeholder="Work calendar" />
        <TextInput label="Secret iCal link" value={url} onChange={setUrl} placeholder="https://calendar.google.com/calendar/ical/..." required />

        <details className="text-xs" style={{ color: themeColors.secondary }}>
          <summary className="cursor-pointer">Where do I find this link?</summary>
          <div className="mt-2 space-y-1.5 pl-1">
            <p>
              <b>Google Calendar:</b> Settings, pick your calendar on the left, scroll to
              &quot;Integrate calendar&quot; and copy &quot;Secret address in iCal format&quot;.
            </p>
            <p>
              <b>Outlook:</b> Settings, Calendar, Shared calendars, &quot;Publish a calendar&quot;,
              choose &quot;Can view all details&quot; and copy the ICS link.
            </p>
            <p>Treat it like a password. Anyone with the link can see your events.</p>
          </div>
        </details>

        <FormButtons onCancel={onClose} submitText="Connect" submitIcon={Link2} isSubmitting={saving} />
      </form>
    </FormWrapper>
  );
}
