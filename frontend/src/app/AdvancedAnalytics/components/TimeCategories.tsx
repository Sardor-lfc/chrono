import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PieChart, BarChart3 } from 'lucide-react'
import { TimeCategoryDTO } from '@/lib/api'

interface TimeCategoriesProps {
  timeCategories: TimeCategoryDTO[]
  isLoading: boolean
}

const TimeCategories: React.FC<TimeCategoriesProps> = ({
  timeCategories,
  isLoading
}) => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5" />
          How Time Is Spent
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-sm text-gray-600">Loading time breakdown...</span>
          </div>
        ) : timeCategories.length > 0 ? (
          <>
            <div className="space-y-3">
              {timeCategories.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <span className="text-sm text-gray-600">{item.hours}h</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{item.percentage}%</span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-amber-50 rounded-lg">
              <h5 className="text-sm font-semibold text-amber-800 mb-1">Time Analysis</h5>
              {(() => {
                const topCategory = timeCategories.reduce((prev, current) => 
                  (prev.hours > current.hours) ? prev : current
                )
                const meetingCategory = timeCategories.find(cat => 
                  cat.category.toLowerCase().includes('meeting')
                )
                const meetingPercentage = meetingCategory ? meetingCategory.percentage : 0

                if (meetingPercentage > 40) {
                  return (
                    <p className="text-sm text-amber-700">
                      High meeting time ({meetingPercentage}%). Consider if all meetings are necessary.
                    </p>
                  )
                } else if (topCategory.percentage > 60) {
                  return (
                    <p className="text-sm text-amber-700">
                      Most time spent on {topCategory.category} ({topCategory.percentage}%). 
                      Good focus if this aligns with priorities.
                    </p>
                  )
                } else {
                  return (
                    <p className="text-sm text-amber-700">
                      Well-balanced time distribution across different activities.
                    </p>
                  )
                }
              })()}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <PieChart className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No time tracking data available</p>
            <p className="text-xs text-gray-400 mt-1">
              Start tracking time to see how work hours are distributed
            </p>
          </div>
        )}

        <Button variant="outline" className="w-full mt-4 gap-2" disabled={isLoading}>
          <BarChart3 className="h-4 w-4" />
          {timeCategories.length > 0 ? 'View Detailed Time Report' : 'Start Time Tracking'}
        </Button>
      </CardContent>
    </Card>
  )
}

export default TimeCategories 