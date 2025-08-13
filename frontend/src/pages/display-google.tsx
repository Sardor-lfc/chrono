import { useEffect, useState } from "react";

export default function CalendarPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/api/google-calendar")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  return (
    <div>
      <h1>Google Calendar Events</h1>
      <ul>
        {events.map((event) => (
          <li key={event.id}>
            {event.summary} — {event.start?.dateTime || event.start?.date}
          </li>
        ))}
      </ul>
    </div>
  );
}
