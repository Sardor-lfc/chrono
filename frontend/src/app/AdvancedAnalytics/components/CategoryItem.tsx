import React from 'react'
import { TimeCategoryDTO } from '@/lib/api'
import { useTheme } from '@/contexts/ThemeContext'

interface CategoryItemProps {
  item: TimeCategoryDTO
}

const CategoryItem: React.FC<CategoryItemProps> = ({ item }) => {
  const { themeColors } = useTheme()

  return (
    <div
      className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-lg transition-colors"
      style={{ backgroundColor: 'transparent' }}
    >
      <div className={`w-3 h-3 rounded-full ${item.color}`} />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium" style={{ color: themeColors.primary }}>{item.category}</span>
          <span className="text-sm" style={{ color: themeColors.secondary }}>{item.hours}h</span>
        </div>
        <div className="w-full rounded-full h-1.5" style={{ backgroundColor: themeColors.border + '60' }}>
          <div
            className={`h-1.5 rounded-full ${item.color}`}
            style={{ width: `${item.percentage}%` }}
          />
        </div>
      </div>
      <span className="text-xs" style={{ color: themeColors.secondary }}>{item.percentage}%</span>
    </div>
  )
}

export default CategoryItem
