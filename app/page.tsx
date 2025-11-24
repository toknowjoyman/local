"use client";

import { useState } from "react";
import ActionList from "@/components/ActionList";
import QuickActions from "@/components/QuickActions";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"quick" | "all">("quick");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            ✊ Activism Action Hub
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
            Got activation energy? Channel it into meaningful action. Find ways to donate, volunteer,
            organize, and make a real difference in your community.
          </p>
        </div>
      </header>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm opacity-90">Action Options</div>
            </div>
            <div>
              <div className="text-3xl font-bold">10</div>
              <div className="text-sm opacity-90">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold">⚡</div>
              <div className="text-sm opacity-90">Quick Actions</div>
            </div>
            <div>
              <div className="text-3xl font-bold">🌍</div>
              <div className="text-sm opacity-90">Local Impact</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("quick")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === "quick"
                  ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              ⚡ Quick Wins
            </button>
            <button
              onClick={() => setActiveTab("all")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === "all"
                  ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              🎯 All Actions
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "quick" && <QuickActions />}
        {activeTab === "all" && <ActionList />}
      </div>

      {/* Categories Overview */}
      <div className="bg-white dark:bg-gray-800 border-t dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
            10 Ways to Channel Your Activism Energy
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: "🎁", label: "Donations", desc: "Food, clothing, blood" },
              { icon: "🤝", label: "Volunteer", desc: "Direct service" },
              { icon: "🌱", label: "Environment", desc: "Cleanup, planting" },
              { icon: "🏘️", label: "Community", desc: "Mutual aid, sharing" },
              { icon: "🗳️", label: "Political", desc: "Voting, advocacy" },
              { icon: "📚", label: "Education", desc: "Teach, mentor" },
              { icon: "❤️", label: "Health", desc: "Medical, wellness" },
              { icon: "💰", label: "Financial", desc: "Funds, support" },
              { icon: "🎨", label: "Creative", desc: "Art, culture" },
              { icon: "💻", label: "Digital", desc: "Online activism" }
            ].map((cat) => (
              <div
                key={cat.label}
                className="text-center p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="text-4xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-gray-900 dark:text-gray-100">{cat.label}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{cat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">About This Hub</h3>
              <p className="text-gray-300 mb-4">
                This platform connects people with meaningful ways to contribute to their communities.
                Whether you have 5 minutes or 5 hours, there's an action you can take.
              </p>
              <p className="text-sm text-gray-400">
                <strong>Note:</strong> This is a demo with sample data. In production, connect to
                real organizations, volunteer databases, and community resources.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4">Make Every Action Count</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓ Start small - quick actions build momentum</li>
                <li>✓ Pick what excites you - sustainability matters</li>
                <li>✓ Go local first - see direct community impact</li>
                <li>✓ Bring friends - collective action multiplies</li>
                <li>✓ Track your impact - celebrate progress</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>Built to empower activists and organize communities. Open source template.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
