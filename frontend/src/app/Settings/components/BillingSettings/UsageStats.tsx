import React from 'react'
import { Progress } from '@/components/ui/progress'
import { 
  Users,
  FolderKanban,
  HardDrive
} from 'lucide-react'
import { BillingInfo } from '../../types'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

export interface UsageStatsProps {
  billingInfo: BillingInfo
  themeColors?: ThemeColors
}


const UsageStats: React.FC<UsageStatsProps> = ({ billingInfo }) => {
  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === -1) return 0 // Unlimited
    return Math.round((used / limit) * 100)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Projects Usage */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <FolderKanban className="h-4 w-4 text-gray-600" />
          <span className="font-medium">Projects</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">
            {billingInfo.usageStats.projectsUsed}
          </span>
          <span className="text-sm text-gray-500">
            {billingInfo.usageStats.projectsLimit === -1 
              ? 'Unlimited' 
              : `/ ${billingInfo.usageStats.projectsLimit}`}
          </span>
        </div>
        {billingInfo.usageStats.projectsLimit !== -1 && (
          <Progress 
            value={getUsagePercentage(billingInfo.usageStats.projectsUsed, billingInfo.usageStats.projectsLimit)} 
            className="mt-2"
          />
        )}
      </div>
      
      {/* Team Members Usage */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Users className="h-4 w-4 text-gray-600" />
          <span className="font-medium">Team Members</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">
            {billingInfo.usageStats.teamMembersUsed}
          </span>
          <span className="text-sm text-gray-500">
            / {billingInfo.usageStats.teamMembersLimit}
          </span>
        </div>
        <Progress 
          value={getUsagePercentage(billingInfo.usageStats.teamMembersUsed, billingInfo.usageStats.teamMembersLimit)} 
          className="mt-2"
        />
      </div>
      
      {/* Storage Usage */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <HardDrive className="h-4 w-4 text-gray-600" />
          <span className="font-medium">Storage</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">
            {billingInfo.usageStats.storageUsed}GB
          </span>
          <span className="text-sm text-gray-500">
            / {billingInfo.usageStats.storageLimit}GB
          </span>
        </div>
        <Progress 
          value={getUsagePercentage(billingInfo.usageStats.storageUsed, billingInfo.usageStats.storageLimit)} 
          className="mt-2"
        />
      </div>
    </div>
  )
}

export default UsageStats