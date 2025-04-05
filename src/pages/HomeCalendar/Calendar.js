"use client";

import { useState } from "react";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const MyCalendar = () => {
  const [view, setView] = useState(Views.MONTH);
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState([
    { title: "Meeting", start: new Date(), end: new Date(), allDay: false },
    { title: "Workout", start: new Date(), end: new Date(), allDay: false },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    start: new Date(),
    end: new Date(),
    allDay: false,
  });

  // Navigation handlers
  const goNext = () => setDate(moment(date).add(1, view.toLowerCase()).toDate());
  const goPrev = () => setDate(moment(date).subtract(1, view.toLowerCase()).toDate());

  const handleAddEvent = (e) => {
    e.preventDefault();
    console.log("Adding new event:", newEvent);
    
    // Ensure proper date objects
    const formattedEvent = {
      ...newEvent,
      start: new Date(newEvent.start),
      end: new Date(newEvent.end)
    };
    
    setEvents(prevEvents => {
      const updatedEvents = [...prevEvents, formattedEvent];
      console.log("Updated events:", updatedEvents);
      return updatedEvents;
    });
    
    setShowModal(false);
    setNewEvent({
      title: "",
      start: new Date(),
      end: new Date(),
      allDay: false,
    });
  };

  const handleDateChange = (field, value) => {
    console.log(`Updating ${field} to:`, value);
    setNewEvent(prev => ({
      ...prev,
      [field]: new Date(value)
    }));
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={goPrev} className="px-4 py-2 bg-gray-200 rounded">⬅ Prev</button>
        <h2 className="text-xl font-bold">{moment(date).format("MMMM YYYY")}</h2>
        <button onClick={goNext} className="px-4 py-2 bg-gray-200 rounded">Next ➡</button>
      </div>

      {/* View Filters and Add Event Button */}
      <div className="flex justify-between mb-4">
        <div className="flex space-x-2">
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
        <button
          onClick={() => {
            console.log("Opening modal");
            setShowModal(true);
          }}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Add Event
        </button>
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
        onSelectSlot={(slotInfo) => {
          console.log("Selected slot:", slotInfo);
          setNewEvent(prev => ({
            ...prev,
            start: slotInfo.start,
            end: slotInfo.end
          }));
          setShowModal(true);
        }}
        selectable={true}
      />

      {/* Add Event Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-xl font-bold mb-4">Add New Event</h3>
            <form onSubmit={handleAddEvent}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Start Date & Time</label>
                <input
                  type="datetime-local"
                  value={moment(newEvent.start).format("YYYY-MM-DDTHH:mm")}
                  onChange={(e) => handleDateChange("start", e.target.value)}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">End Date & Time</label>
                <input
                  type="datetime-local"
                  value={moment(newEvent.end).format("YYYY-MM-DDTHH:mm")}
                  onChange={(e) => handleDateChange("end", e.target.value)}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newEvent.allDay}
                    onChange={(e) => setNewEvent({ ...newEvent, allDay: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium">All Day Event</span>
                </label>
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCalendar;
