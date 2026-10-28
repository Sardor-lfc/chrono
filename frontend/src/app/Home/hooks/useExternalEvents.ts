import { useCallback, useEffect, useState } from "react";
import { addDays, endOfMonth, format, startOfMonth, subDays } from "date-fns";
import { toast } from "sonner";
import { fetchExternalEvents, type ExternalEvent } from "@/lib/api/calendarFeeds/calendarFeedsApi";

export function useExternalEvents(date: Date) {
  const [events, setEvents] = useState<ExternalEvent[]>([]);
  const [version, setVersion] = useState(0);

  const from = format(subDays(startOfMonth(date), 7), 'yyyy-MM-dd');
  const to = format(addDays(endOfMonth(date), 7), 'yyyy-MM-dd');

  useEffect(() => {
    let cancelled = false;
    fetchExternalEvents(from, to)
      .then(res => {
        if (cancelled) return;
        setEvents(res.events);
        if (res.failed.length > 0) toast.warning(`Couldn't load ${res.failed.join(', ')}. Check the link in Connected calendars.`);
      })
      .catch(() => !cancelled && setEvents([]));
    return () => {
      cancelled = true;
    };
  }, [from, to, version]);

  const reload = useCallback(() => setVersion(v => v + 1), []);

  return { events, reload };
}
