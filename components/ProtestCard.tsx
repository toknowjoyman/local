import { Protest } from "@/types";
import { formatDate, formatTime } from "@/lib/utils";

interface ProtestCardProps {
  protest: Protest;
  distance?: number;
}

export default function ProtestCard({ protest, distance }: ProtestCardProps) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {protest.title}
        </h3>
        {protest.isOngoing && (
          <span className="px-3 py-1 text-sm bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full">
            Ongoing
          </span>
        )}
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-4">{protest.description}</p>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-semibold">📅</span>
          <span className="text-gray-700 dark:text-gray-300">
            {formatDate(protest.date)} at {formatTime(protest.date)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">📍</span>
          <span className="text-gray-700 dark:text-gray-300">
            {protest.location.address}, {protest.location.city}, {protest.location.state}
          </span>
        </div>

        {distance !== undefined && (
          <div className="flex items-center gap-2">
            <span className="font-semibold">🗺️</span>
            <span className="text-gray-700 dark:text-gray-300">
              {distance.toFixed(1)} miles away
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="font-semibold">👥</span>
          <span className="text-gray-700 dark:text-gray-300">
            Organized by {protest.organizer}
            {protest.estimatedAttendance &&
              ` • ${protest.estimatedAttendance.toLocaleString()} expected`
            }
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {protest.cause.map((cause) => (
            <span
              key={cause}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded"
            >
              {cause}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
