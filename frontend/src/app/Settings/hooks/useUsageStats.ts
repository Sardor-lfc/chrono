import { useContext } from 'react'
import { SettingsContext } from '../components/SettingsProvider'

export const useUsageStats = () => {
  const context = useContext(SettingsContext)
  
  if (!context) {
    throw new Error('useUsageStats must be used within a SettingsProvider')
  }
  
  const { 
    billingInfo, 
    refreshProjectCount, 
    refreshTeamMemberCount, 
    refreshUsageStats 
  } = context
  
  return {
    usageStats: billingInfo.usageStats,
    refreshProjectCount,
    refreshTeamMemberCount,
    refreshUsageStats
  }
}