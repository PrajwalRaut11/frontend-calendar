import React, { useState, useEffect } from "react";
import dayjs from "dayjs";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [events, setEvents] = useState([]);

  // Load events from JSON file in public folder
  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error loading events:", err));
  }, []);

  const monthStart = currentDate.startOf("month");
  const monthEnd = currentDate.endOf("month");
  const startDate = monthStart.startOf("week");
  const endDate = monthEnd.endOf("week");
  const today = dayjs();

  const generateDays = () => {
    const days = [];
    let day = startDate.clone();
    while (day.isBefore(endDate) || day.isSame(endDate, "day")) {
      days.push(day.clone());
      day = day.add(1, "day");
    }
    return days;
  };

  const getEventsForDate = (date) => {
    return events.filter((ev) => dayjs(ev.date).isSame(date, "day"));
  };

  const handlePrevMonth = () => {
    setCurrentDate(currentDate.subtract(1, "month"));
  };

  const handleNextMonth = () => {
    setCurrentDate(currentDate.add(1, "month"));
  };

  const eventColors = {
    Meeting: "bg-blue-500",
    Workshop: "bg-green-500",
    Marketing: "bg-yellow-500",
    Review: "bg-purple-500",
    Default: "bg-gray-400",
  };

  const days = generateDays();

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-50">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevMonth}
              className="px-3 py-1 text-gray-700 hover:text-blue-600"
            >
              ◀
            </button>
            <h2 className="text-xl font-semibold text-gray-800">
              {currentDate.format("MMMM YYYY")}
            </h2>
            <button
              onClick={handleNextMonth}
              className="px-3 py-1 text-gray-700 hover:text-blue-600"
            >
              ▶
            </button>
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
            + Add Event
          </button>
        </div>

        {/* Week Days */}
        <div className="grid grid-cols-7 text-center font-medium text-gray-600 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1 text-sm">
          {days.map((day, idx) => {
            const isCurrentMonth = day.month() === currentDate.month();
            const isToday = day.isSame(today, "day");
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={idx}
                className={`h-28 border rounded-lg flex flex-col p-2 relative overflow-hidden ${
                  isCurrentMonth ? "bg-white" : "bg-gray-100 text-gray-400"
                } ${isToday ? "border-blue-500 border-2" : "border-gray-200"}`}
              >
                <div className="text-right text-xs mb-1">{day.date()}</div>

                <div className="flex flex-col gap-1 overflow-y-auto">
                  {dayEvents.map((ev, i) => (
                    <div
                      key={i}
                      className={`text-white text-xs rounded-md px-1 py-0.5 truncate shadow-sm ${
                        eventColors[ev.type] || eventColors.Default
                      }`}
                      title={`${ev.title} • ${ev.time}`}
                    >
                      {ev.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;