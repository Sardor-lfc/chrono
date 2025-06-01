import React from 'react'
import dynamic from 'next/dynamic'

// Dynamically import client components with no SSR
const PieChart = dynamic(() => import('../../pages/pieChart/pieChart'), {
  ssr: false
})
const Calendar = dynamic(() => import('../../pages/HomeCalendar/Calendar'), {
  ssr: false
})

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
       

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-8 min-h-[calc(100vh-200px)]">
          {/* Calendar Section - 70% */}
          <div className="col-span-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden h-full">
              <div className="bg-white/80 border-b border-gray-100 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Calendar</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage your schedule and events</p>
                  </div>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="p-6 h-full">
                <Calendar />
              </div>
            </div>
          </div>

          {/* Pie Chart Section - 30% */}
          <div className="col-span-4 space-y-6">
            {/* Main Pie Chart Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden h-full">
              <div className="bg-white/80 border-b border-gray-100 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Analytics</h2>
                    <p className="text-gray-500 text-sm mt-1">Today's productivity insights</p>
                  </div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="p-6">
                <PieChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 