import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PieChart, BarChart3 } from 'lucide-react'
import { TimeCategoryDTO } from '@/lib/api'
import { getTimeAnalysisInsight } from '../utils'
import CategoryItem from './CategoryItem'

interface TimeCategoriesProps {
  timeCategories: TimeCategoryDTO[]
  isLoading: boolean
}

// Shows loading spinner
const LoadingState = () => (
  <div className="flex items-center justify-center py-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
    <span className="ml-2 text-sm text-gray-600">Loading time breakdown...</span>
  </div>
)

// Shows when no data exists
const EmptyState = () => (
  <div className="text-center py-8 text-gray-500">
    <PieChart className="h-8 w-8 mx-auto mb-2 opacity-50" />
    <p className="text-sm">No time tracking data available</p>
    <p className="text-xs text-gray-400 mt-1">
      Start tracking time to see how work hours are distributed
    </p>
  </div>
)

// Shows insight box with analysis
const AnalysisInsight: React.FC<{ message: string }> = ({ message }) => (
  <div className="mt-4 p-3 bg-amber-50 rounded-lg">
    <h5 className="text-sm font-semibold text-amber-800 mb-1">Time Analysis</h5>
    <p className="text-sm text-amber-700">{message}</p>
  </div>
)

const TimeCategories: React.FC<TimeCategoriesProps> = ({
  timeCategories,
  isLoading
}) => {
  const hasData = timeCategories.length > 0
  const analysisMessage = getTimeAnalysisInsight(timeCategories)
  const buttonText = hasData ? 'View Detailed Time Report' : 'Start Time Tracking'

  const renderContent = () => {
    if (isLoading) return <LoadingState />
    if (!hasData) return <EmptyState />

    return (
      <>
        <div className="space-y-3">
          {timeCategories.map((item, index) => (
            <CategoryItem key={index} item={item} />
          ))}
        </div>
        <AnalysisInsight message={analysisMessage} />
      </>
    )
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5" />
          How Time Is Spent
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {renderContent()}

        <Button variant="outline" className="w-full mt-4 gap-2" disabled={isLoading}>
          <BarChart3 className="h-4 w-4" />
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  )
}

export default TimeCategories
