'use client';

import { useState } from 'react';

export default function Home() {
  const [activeMfe, setActiveMfe] = useState<'marketing' | 'dashboard' | 'reports'>('marketing');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Micro-Frontend Architecture Demo</h1>
        <nav className="flex gap-3 mb-8 p-1 bg-white rounded-lg shadow-sm border border-gray-200">
          <button 
            onClick={() => setActiveMfe('marketing')}
            className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
              activeMfe === 'marketing' 
                ? 'bg-blue-500 text-white shadow-md transform scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-blue-600 hover:shadow-sm'
            }`}
          >
            📈 Marketing
          </button>
          <button 
            onClick={() => setActiveMfe('dashboard')}
            className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
              activeMfe === 'dashboard' 
                ? 'bg-green-500 text-white shadow-md transform scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-green-600 hover:shadow-sm'
            }`}
          >
            📊 Dashboard
          </button>
          <button 
            onClick={() => setActiveMfe('reports')}
            className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
              activeMfe === 'reports' 
                ? 'bg-purple-500 text-white shadow-md transform scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-purple-600 hover:shadow-sm'
            }`}
          >
            📋 Reports
          </button>
        </nav>
        <main className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          {activeMfe === 'marketing' && (
            <iframe
              src="http://localhost:3001"
              title="Marketing MFE"
              className="w-full h-[600px] border-none"
              sandbox="allow-scripts allow-same-origin"
            />
          )}
          {activeMfe === 'reports' && (
            <iframe
              src="http://localhost:3002"
              title="Reports MFE"
              className="w-full h-[600px] border-none"
              sandbox="allow-scripts allow-same-origin"
            />
          )}
          {activeMfe === 'dashboard' && (
            <iframe
              src="http://localhost:5173"
              title="Dashboard MFE"
              className="w-full h-[600px] border-none"
              sandbox="allow-scripts allow-same-origin"
            />
          )}
        </main>
      </div>
    </div>
  );
}
