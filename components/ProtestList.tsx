"use client";

import { useState, useEffect } from "react";
import { Protest, UserLocation } from "@/types";
import { mockProtests } from "@/lib/mockData";
import { sortProtestsByDistance, getUserLocation } from "@/lib/utils";
import ProtestCard from "./ProtestCard";

export default function ProtestList() {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [protests, setProtests] = useState<(Protest & { distance?: number })[]>(mockProtests);
  const [filter, setFilter] = useState<"all" | "ongoing" | "upcoming">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLocation = async () => {
      const location = await getUserLocation();
      setUserLocation(location);

      if (location) {
        const sortedProtests = sortProtestsByDistance(mockProtests, location);
        setProtests(sortedProtests);
      }
      setLoading(false);
    };

    loadLocation();
  }, []);

  const filteredProtests = protests.filter((protest) => {
    if (filter === "ongoing") return protest.isOngoing;
    if (filter === "upcoming") return !protest.isOngoing && protest.date > new Date();
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Find Protests Near You
          </h2>
          {userLocation && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Showing events sorted by distance from your location
            </p>
          )}
          {!userLocation && !loading && (
            <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1">
              Enable location access to see distances
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("ongoing")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "ongoing"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            Ongoing
          </button>
          <button
            onClick={() => setFilter("upcoming")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "upcoming"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            Upcoming
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">Loading protests...</p>
        </div>
      ) : filteredProtests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No protests found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredProtests.map((protest) => (
            <ProtestCard
              key={protest.id}
              protest={protest}
              distance={protest.distance}
            />
          ))}
        </div>
      )}
    </div>
  );
}
