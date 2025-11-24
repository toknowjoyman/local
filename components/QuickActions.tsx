"use client";

import { getQuickActions } from "@/lib/activismData";

export default function QuickActions() {
  const quickActions = getQuickActions();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          ⚡ Quick Wins - Act Right Now
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          These actions take less than 15 minutes and can be done immediately from your device.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <div
            key={action.id}
            className="border-2 rounded-lg p-5 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border-blue-200 dark:border-gray-600 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">
                {action.category === "donation" && "🎁"}
                {action.category === "digital" && "💻"}
                {action.category === "health" && "❤️"}
                {action.category === "community" && "🏘️"}
                {action.category === "creative" && "🎨"}
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {action.subcategory}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {action.description}
            </p>

            {action.actionUrl ? (
              <a
                href={action.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Take Action Now →
              </a>
            ) : (
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {action.whatToExpect}
              </div>
            )}

            <div className="flex flex-wrap gap-1 mt-3">
              {action.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-lg p-6">
        <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-2">
          💡 Pro Tip: Stack Your Impact
        </h3>
        <p className="text-gray-700 dark:text-gray-300">
          Combine quick actions! While waiting for coffee, sign a petition. During your lunch break,
          donate blood. Small actions add up to massive collective change.
        </p>
      </div>
    </div>
  );
}
