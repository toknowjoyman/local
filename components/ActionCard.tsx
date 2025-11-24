import { ActivismAction } from "@/types";

interface ActionCardProps {
  action: ActivismAction;
  distance?: number;
}

const categoryIcons: Record<string, string> = {
  donation: "🎁",
  volunteer: "🤝",
  environmental: "🌱",
  community: "🏘️",
  political: "🗳️",
  educational: "📚",
  health: "❤️",
  financial: "💰",
  creative: "🎨",
  digital: "💻"
};

const timeColors = {
  quick: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  short: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  ongoing: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
};

const timeLabels = {
  quick: "< 15 min",
  short: "1-3 hours",
  medium: "Half day",
  ongoing: "Recurring"
};

export default function ActionCard({ action, distance }: ActionCardProps) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-3xl">{categoryIcons[action.category]}</span>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {action.title}
            </h3>
            {action.subcategory && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {action.subcategory}
              </p>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 text-xs rounded-full whitespace-nowrap ${timeColors[action.timeCommitment]}`}>
          {timeLabels[action.timeCommitment]}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        {action.description}
      </p>

      {/* Details Grid */}
      <div className="space-y-2 text-sm mb-4">
        {/* Location */}
        {action.location && (
          <div className="flex items-start gap-2">
            <span className="font-semibold text-gray-700 dark:text-gray-300">📍</span>
            <div>
              {action.location.name && (
                <div className="font-medium text-gray-900 dark:text-gray-100">
                  {action.location.name}
                </div>
              )}
              <div className="text-gray-600 dark:text-gray-400">
                {action.location.address && `${action.location.address}, `}
                {action.location.city}, {action.location.state}
                {distance !== undefined && ` • ${distance.toFixed(1)} mi away`}
              </div>
            </div>
          </div>
        )}

        {/* Organization */}
        {action.organization && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 dark:text-gray-300">🏢</span>
            <span className="text-gray-700 dark:text-gray-300">{action.organization}</span>
          </div>
        )}

        {/* Hours */}
        {action.hoursAvailable && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 dark:text-gray-300">🕐</span>
            <span className="text-gray-700 dark:text-gray-300">{action.hoursAvailable}</span>
          </div>
        )}

        {/* Contact Info */}
        <div className="flex flex-wrap gap-3 mt-2">
          {action.website && (
            <a
              href={action.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              🌐 Website
            </a>
          )}
          {action.phone && (
            <a
              href={`tel:${action.phone}`}
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              📞 {action.phone}
            </a>
          )}
          {action.email && (
            <a
              href={`mailto:${action.email}`}
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              ✉️ Email
            </a>
          )}
        </div>
      </div>

      {/* What to Expect / Bring / Requirements */}
      {(action.whatToExpect || action.whatToBring || action.requirements) && (
        <div className="border-t dark:border-gray-700 pt-4 mt-4 space-y-2 text-sm">
          {action.whatToExpect && (
            <div>
              <span className="font-semibold text-gray-900 dark:text-gray-100">What to expect: </span>
              <span className="text-gray-600 dark:text-gray-400">{action.whatToExpect}</span>
            </div>
          )}
          {action.whatToBring && (
            <div>
              <span className="font-semibold text-gray-900 dark:text-gray-100">What to bring: </span>
              <span className="text-gray-600 dark:text-gray-400">{action.whatToBring}</span>
            </div>
          )}
          {action.requirements && action.requirements.length > 0 && (
            <div>
              <span className="font-semibold text-gray-900 dark:text-gray-100">Requirements: </span>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mt-1">
                {action.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        {action.tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Quick Action Button */}
      {action.isQuickAction && action.actionUrl && (
        <div className="mt-4">
          <a
            href={action.actionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Take Action Now →
          </a>
        </div>
      )}
    </div>
  );
}
