"use client";

import { mockProtests } from "@/lib/mockData";
import { formatDate, formatTime } from "@/lib/utils";

export default function CalendarView() {
  // Get upcoming protests (not ongoing, and in the future)
  const upcomingProtests = mockProtests
    .filter((protest) => !protest.isOngoing && protest.date > new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // Group by week
  const protestsByWeek: { [key: string]: typeof upcomingProtests } = {};
  upcomingProtests.forEach((protest) => {
    const weekStart = new Date(protest.date);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay()); // Get Sunday
    const weekKey = weekStart.toISOString().split("T")[0];

    if (!protestsByWeek[weekKey]) {
      protestsByWeek[weekKey] = [];
    }
    protestsByWeek[weekKey].push(protest);
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Upcoming Events Calendar
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Plan ahead and mark your calendar for upcoming protests and rallies.
        </p>
      </div>

      {upcomingProtests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">
            No upcoming events scheduled at this time.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(protestsByWeek).map(([weekStart, protests]) => {
            const weekDate = new Date(weekStart);
            const weekEnd = new Date(weekDate);
            weekEnd.setDate(weekEnd.getDate() + 6);

            return (
              <div key={weekStart} className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 border-b pb-2 dark:border-gray-700">
                  Week of {weekDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                  {" - "}
                  {weekEnd.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                </h3>

                <div className="grid gap-4">
                  {protests.map((protest) => (
                    <div
                      key={protest.id}
                      className="flex gap-4 p-4 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex-shrink-0 text-center bg-blue-100 dark:bg-blue-900 rounded-lg p-3 min-w-[80px]">
                        <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                          {protest.date.getDate()}
                        </div>
                        <div className="text-xs text-blue-700 dark:text-blue-300 uppercase">
                          {protest.date.toLocaleDateString("en-US", { month: "short" })}
                        </div>
                        <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          {formatTime(protest.date)}
                        </div>
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1">
                          {protest.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {protest.location.city}, {protest.location.state}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {protest.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {protest.cause.map((cause) => (
                            <span
                              key={cause}
                              className="px-2 py-1 text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded"
                            >
                              {cause}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
