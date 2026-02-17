import React from 'react'
import { TimeCategoryDTO } from '@/lib/api'

interface CategoryItemProps {
  item: TimeCategoryDTO
}

// Shows a single time category with progress bar
const CategoryItem: React.FC<CategoryItemProps> = ({ item }) => {
  return (
    <div className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-lg hover:bg-gray-50">
      <div className={`w-3 h-3 rounded-full ${item.color}`} />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-900">{item.category}</span>
          <span className="text-sm text-gray-600">{item.hours}h</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full ${item.color}`}
            style={{ width: `${item.percentage}%` }}
          />
        </div>
      </div>
      <span className="text-xs text-gray-500">{item.percentage}%</span>
    </div>
  )
}

export default CategoryItem
