"use client";

import { useState, useEffect } from "react";
import { ActivismAction, UserLocation, ActionCategory, TimeCommitment } from "@/types";
import { activismActions } from "@/lib/activismData";
import { sortProtestsByDistance, getUserLocation } from "@/lib/utils";
import ActionCard from "./ActionCard";

const categoryLabels: Record<ActionCategory, string> = {
  donation: "🎁 Donations",
  volunteer: "🤝 Volunteer",
  environmental: "🌱 Environment",
  community: "🏘️ Community",
  political: "🗳️ Political",
  educational: "📚 Education",
  health: "❤️ Health",
  financial: "💰 Financial",
  creative: "🎨 Creative",
  digital: "💻 Digital"
};

export default function ActionList() {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [actions, setActions] = useState<(ActivismAction & { distance?: number })[]>(activismActions);
  const [selectedCategory, setSelectedCategory] = useState<ActionCategory | "all">("all");
  const [selectedTime, setSelectedTime] = useState<TimeCommitment | "all">("all");
  const [showQuickOnly, setShowQuickOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLocation = async () => {
      const location = await getUserLocation();
      setUserLocation(location);

      if (location) {
        // Calculate distances for actions with locations
        const actionsWithDistance = activismActions.map(action => {
          if (action.location?.coordinates) {
            const distance = calculateDistance(
              location.lat,
              location.lng,
              action.location.coordinates.lat,
              action.location.coordinates.lng
            );
            return { ...action, distance };
          }
          return action;
        });
        setActions(actionsWithDistance);
      }
      setLoading(false);
    };

    loadLocation();
  }, []);

  // Simple distance calculation
  function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 3959; // Earth's radius in miles
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function toRad(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Filter actions
  const filteredActions = actions.filter((action) => {
    if (selectedCategory !== "all" && action.category !== selectedCategory) return false;
    if (selectedTime !== "all" && action.timeCommitment !== selectedTime) return false;
    if (showQuickOnly && !action.isQuickAction) return false;
    return true;
  });

  // Sort by distance if available
  const sortedActions = filteredActions.sort((a, b) => {
    if (a.distance !== undefined && b.distance !== undefined) {
      return a.distance - b.distance;
    }
    if (a.distance !== undefined) return -1;
    if (b.distance !== undefined) return 1;
    return 0;
  });

  const categories = Object.keys(categoryLabels) as ActionCategory[];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Take Action Now
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {userLocation
            ? "Showing actions near you - sorted by distance"
            : "Browse actions you can take to make a difference"}
        </p>
      </div>

      {/* Quick Actions Toggle */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={showQuickOnly}
            onChange={(e) => setShowQuickOnly(e.target.checked)}
            className="w-5 h-5 rounded text-blue-600 focus:ring-2 focus:ring-blue-500"
          />
          <div>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              ⚡ Show Quick Actions Only
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Filter for actions you can do right now (< 15 minutes)
            </p>
          </div>
        </label>
      </div>

      {/* Category Filters */}
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Filter by Category
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-blue-600 text-white"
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
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>
      </div>

      {/* Time Commitment Filters */}
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Time Available
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTime("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTime === "all"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            Any Time
          </button>
          <button
            onClick={() => setSelectedTime("quick")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTime === "quick"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            ⚡ Quick (&lt; 15 min)
          </button>
          <button
            onClick={() => setSelectedTime("short")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTime === "short"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            🕐 1-3 Hours
          </button>
          <button
            onClick={() => setSelectedTime("medium")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTime === "medium"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            📅 Half Day
          </button>
          <button
            onClick={() => setSelectedTime("ongoing")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTime === "ongoing"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            🔄 Recurring
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Showing {sortedActions.length} {sortedActions.length === 1 ? 'action' : 'actions'}
      </div>

      {/* Actions List */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">Loading actions...</p>
        </div>
      ) : sortedActions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            No actions found matching your filters.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSelectedTime("all");
              setShowQuickOnly(false);
            }}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {sortedActions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              distance={action.distance}
            />
          ))}
        </div>
      )}
    </div>
  );
}
