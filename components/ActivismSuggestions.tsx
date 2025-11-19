"use client";

import { useState } from "react";
import { activismSuggestions } from "@/lib/mockData";
import { ActivismSuggestion } from "@/types";

const categoryIcons: Record<ActivismSuggestion["category"], string> = {
  digital: "💻",
  community: "🤝",
  educational: "📚",
  financial: "💰",
  creative: "🎨",
  political: "🏛️",
};

const timeCommitmentColors = {
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
};

export default function ActivismSuggestions() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredSuggestions = selectedCategory
    ? activismSuggestions.filter((s) => s.category === selectedCategory)
    : activismSuggestions;

  const categories = Array.from(new Set(activismSuggestions.map((s) => s.category)));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Alternative Ways to Activate
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Can't make it to a protest? Here are other powerful ways to channel your activism energy.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedCategory === null
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {categoryIcons[category as ActivismSuggestion["category"]]} {category}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredSuggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="border rounded-lg p-6 bg-white dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {categoryIcons[suggestion.category]}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {suggestion.title}
                </h3>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded ${
                  timeCommitmentColors[suggestion.timeCommitment]
                }`}
              >
                {suggestion.timeCommitment} time
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {suggestion.description}
            </p>

            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-2">
                  Ways to Get Involved:
                </h4>
                <ul className="space-y-1">
                  {suggestion.examples.map((example, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {suggestion.resources && suggestion.resources.length > 0 && (
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-2">
                    Resources:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {suggestion.resources.map((resource, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-purple-50 text-purple-700 dark:bg-purple-900 dark:text-purple-200 rounded"
                      >
                        {resource}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
