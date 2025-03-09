"use client";

import { useState } from "react";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const MyCalendar = () => {
  const [view, setView] = useState(Views.MONTH); // Default view
  const [date, setDate] = useState(new Date());

  // Dummy events
  const events = [
    { title: "Meeting", start: new Date(), end: new Date(), allDay: false },
    { title: "Workout", start: new Date(), end: new Date(), allDay: false },
  ];

  // Navigation handlers
  const goNext = () => setDate(moment(date).add(1, view.toLowerCase()).toDate());
  const goPrev = () => setDate(moment(date).subtract(1, view.toLowerCase()).toDate());

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={goPrev} className="px-4 py-2 bg-gray-200 rounded">⬅ Prev</button>
        <h2 className="text-xl font-bold">{moment(date).format("MMMM YYYY")}</h2>
        <button onClick={goNext} className="px-4 py-2 bg-gray-200 rounded">Next ➡</button>
      </div>

      {/* View Filters */}
      <div className="flex space-x-2 mb-4">
        {["day", "week", "month", "year"].map((v) => (
          <button
            key={v}
            onClick={() => setView(v === "year" ? Views.MONTH : Views[v.toUpperCase()])}
            className={`px-4 py-2 rounded ${view === Views[v.toUpperCase()] ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>

      {/* Calendar */}
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        date={date}
        view={view}
        onView={(v) => setView(v)}
        onNavigate={(newDate) => setDate(newDate)}
        style={{ height: 500 }}
      />
    </div>
  );
};

export default MyCalendar;
