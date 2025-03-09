import React from 'react'
import PieChart from './pieChart/pieChart'	
import Calendar from './HomeCalendar/Calendar'

function Home() {
  return (
    <div className="container mx-auto p-4">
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
    </div>
  )
}

export default Home