import { TabsTrigger } from '@/components/ui/tabs'
import type { LucideIcon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor } from '@/app/Settings/utils/themeUtils'

interface PortalTabTriggerProps {
  value: string
  activeTab: string
  icon: LucideIcon
  label: string
  shortLabel: string
}

export default function PortalTabTrigger({ value, activeTab, icon: Icon, label, shortLabel }: PortalTabTriggerProps) {
  const { themeColors } = useTheme()
  const isActive = activeTab === value

  return (
    <TabsTrigger
      value={value}
      className="gap-1.5 md:gap-2 whitespace-nowrap text-xs md:text-sm flex-shrink-0 px-3 py-2"
      style={{
        color: isActive ? getTextColor(themeColors.primary) : getTextColor(themeColors.background),
        backgroundColor: isActive ? themeColors.primary : 'transparent'
      }}
    >
      <Icon className="h-4 w-4" />
      <span className="hidden md:inline">{label}</span>
      <span className="md:hidden">{shortLabel}</span>
    </TabsTrigger>
  )
}
