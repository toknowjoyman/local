"use client";

import { useState } from "react";
import ProtestList from "@/components/ProtestList";
import CalendarView from "@/components/CalendarView";
import ActivismSuggestions from "@/components/ActivismSuggestions";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"nearby" | "calendar" | "alternatives">("nearby");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
            ✊ Protest Finder
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Find nearby protests and discover powerful ways to make your voice heard
          </p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab("nearby")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === "nearby"
                  ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              📍 Nearby Protests
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === "calendar"
                  ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              📅 Calendar
            </button>
            <button
              onClick={() => setActiveTab("alternatives")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === "alternatives"
                  ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              💡 Alternative Actions
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "nearby" && <ProtestList />}
        {activeTab === "calendar" && <CalendarView />}
        {activeTab === "alternatives" && <ActivismSuggestions />}
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="mb-2">
              <strong>Important:</strong> Always protest safely. Know your rights, bring necessary supplies,
              and stay aware of your surroundings.
            </p>
            <p className="text-sm">
              This is a demo app with sample data. In production, connect to real protest/event APIs
              or community-sourced databases.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
