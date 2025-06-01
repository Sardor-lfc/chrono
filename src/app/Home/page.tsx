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
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-8"> {/* 70% width */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <Calendar />
        </div>
      </div>
      <div className="col-span-4"> {/* 30% width */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <PieChart />
        </div>
      </div>
    </div>
  )
} 