import React from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { LineChart } from 'lucide-react'
import { TimeRangeValue } from '../types'

interface PageHeaderProps {
  timeRange: TimeRangeValue
  onTimeRangeChange: (value: TimeRangeValue) => void
}

const PageHeader: React.FC<PageHeaderProps> = ({
  timeRange,
  onTimeRangeChange
}) => {
  // Cast needed because Select returns string, but we know it's always a valid TimeRangeValue
  const handleChange = (value: string) => {
    onTimeRangeChange(value as TimeRangeValue)
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Business Analytics Dashboard
          </h1>
          <p className="text-gray-600">
            See how profitable your projects are and where your team spends time.
            All data comes directly from your project management system.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={handleChange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-2">
            <LineChart className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PageHeader
