
import { useState } from "react";

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const today = new Date();

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  function changeMonth(offset) {
    setCurrentDate(new Date(year, month + offset, 1));
  }

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Calendar
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View your tasks by their due dates.
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <button
            onClick={() => changeMonth(-1)}
            className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-100"
          >
            ←
          </button>

          <h2 className="font-semibold text-slate-800 min-w-36 text-center">
            {monthName} {year}
          </h2>

          <button
            onClick={() => changeMonth(1)}
            className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-100"
          >
            →
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Weekdays */}
        <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
          {days.map((day) => (
            <div
              key={day}
              className="text-center py-3 text-xs sm:text-sm font-semibold text-slate-600"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7">
          {/* Empty cells before the first day */}
          {Array.from({ length: firstDay }).map((_, index) => (
            <div
              key={`empty-${index}`}
              className="min-h-20 sm:min-h-28 border-b border-r border-slate-100 bg-slate-50/50"
            />
          ))}

          {/* Actual dates */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;

            return (
              <div
                key={day}
                className="min-h-20 sm:min-h-28 p-1 sm:p-2 border-b border-r border-slate-100"
              >
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 text-xs sm:text-sm rounded-full ${
                    isToday(day)
                      ? "bg-blue-600 text-white font-semibold"
                      : "text-slate-700"
                  }`}
                >
                  {day}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calendar;
