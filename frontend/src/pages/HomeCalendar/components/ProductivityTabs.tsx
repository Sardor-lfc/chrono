"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  MoreVertical,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  Plus
} from "lucide-react";

/**
 * Productivity Tabs Component
 * 
 * This component displays the productivity tabs at the top of the calendar.
 * Each tab represents a different type of data (Activities, Clients, Projects, etc.)
 * Users can click on tabs to filter the calendar view and access the three-dots menu
 * to add new items of that type.
 * 
 * Props:
 * - activeTab: Which tab is currently selected
 * - onTabChange: Function called when user clicks a tab
 * - onMenuAction: Function called when user selects an action from the menu
 */
interface ProductivityTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onMenuAction: (action: string) => void;
}

/**
 * Available productivity tabs with their icons and colors
 * Each tab represents a different type of calendar data
 */
const productivityTabs = [
  { id: 'Activity', label: 'Activity', icon: Activity, color: 'blue' },
  { id: 'Clients', label: 'Clients', icon: Users, color: 'emerald' },
  { id: 'Projects', label: 'Projects', icon: FolderKanban, color: 'purple' },
  { id: 'Tasks', label: 'Tasks', icon: CheckSquare, color: 'amber' },
  { id: 'Sessions', label: 'Sessions', icon: Video, color: 'rose' },
];

/**
 * Returns the menu items available for each tab
 * @param activeTab - The currently selected tab
 * @returns Array of menu items with labels, icons, and actions
 */
const getTabMenuItems = (activeTab: string) => {
  switch(activeTab) {
    case 'Activity':
      return [
        { label: 'Add Activity', icon: Plus, action: 'addActivity' }
      ];
    case 'Clients':
      return [
        { label: 'Add Client Meeting', icon: Plus, action: 'addClient' },
        { label: 'New Client Call', icon: Video, action: 'addClient' }
      ];
    case 'Projects':
      return [
        { label: 'Add Project Task', icon: Plus, action: 'addProject' },
        { label: 'Project Review', icon: CheckSquare, action: 'addProject' }
      ];
    case 'Tasks':
      return [
        { label: 'Add Task', icon: Plus, action: 'addTask' },
        { label: 'Quick Task', icon: Plus, action: 'addTask' }
      ];
    case 'Sessions':
      return [
        { label: 'Add Session', icon: Plus, action: 'addSession' },
        { label: 'Add Planned Session', icon: Plus, action: 'addPlannedSession' },
        { label: 'Add Plan Schedule', icon: Plus, action: 'addPlanSchedule' },
        { label: 'Refresh Schedule', icon: Plus, action: 'refreshSchedule' },
        { label: 'Clear Schedule', icon: Plus, action: 'clearSchedule' }
      ];
    default:
      return [];
  }
};

/**
 * Returns the appropriate CSS classes for tab colors based on active state
 * @param color - The color theme for the tab
 * @param isActive - Whether the tab is currently selected
 * @returns CSS classes for styling
 */
const getTabColor = (color: string, isActive: boolean) => {
  const colors = {
    blue: isActive ? 'bg-blue-500 text-white' : 'text-blue-600 hover:bg-blue-50',
    emerald: isActive ? 'bg-emerald-500 text-white' : 'text-emerald-600 hover:bg-emerald-50',
    purple: isActive ? 'bg-purple-500 text-white' : 'text-purple-600 hover:bg-purple-50',
    amber: isActive ? 'bg-amber-500 text-white' : 'text-amber-600 hover:bg-amber-50',
    rose: isActive ? 'bg-rose-500 text-white' : 'text-rose-600 hover:bg-rose-50',
  };
  return colors[color as keyof typeof colors] || colors.blue;
};

export default function ProductivityTabs({
  activeTab,
  onTabChange,
  onMenuAction
}: ProductivityTabsProps) {
  // State to control which popup menu is visible
  const [showPopup, setShowPopup] = React.useState(false);
  const [activePopupTab, setActivePopupTab] = React.useState<string | null>(null);

  /**
   * Handles when user clicks on a tab
   * @param tabId - The ID of the tab that was clicked
   */
  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setActivePopupTab(null);
    setShowPopup(false);
  };

  /**
   * Handles when user clicks on the three-dots menu button
   * @param tabId - The ID of the tab whose menu was clicked
   * @param e - The click event
   */
  const handleMenuClick = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the tab click from also firing
    if (activePopupTab === tabId && showPopup) {
      // If clicking the same menu, close it
      setShowPopup(false);
      setActivePopupTab(null);
    } else {
      // Open the menu for this tab
      setActivePopupTab(tabId);
      setShowPopup(true);
    }
  };

  /**
   * Handles when user selects an action from the menu
   * @param action - The action that was selected
   */
  const handleMenuAction = (action: string) => {
    setShowPopup(false);
    setActivePopupTab(null);
    onMenuAction(action);
  };

  // Close popup when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowPopup(false);
      setActivePopupTab(null);
    };

    if (showPopup) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showPopup]);

  return (
    <div className="px-4 py-2">
      <div className="w-full">
        {/* Main tabs container */}
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-2xl p-2 border border-slate-200/60 justify-between items-center">
          <div className="flex gap-2">
            {/* Render each productivity tab */}
            {productivityTabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              const isPopupVisible = showPopup && activePopupTab === tab.id;

              return (
                <div key={tab.id} className="relative flex items-center">
                  {/* Tab Button */}
                  <button
                    onClick={() => handleTabClick(tab.id)}
                    className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300
                      ${isActive 
                        ? `${getTabColor(tab.color, true)} shadow-lg shadow-current/20` 
                        : `${getTabColor(tab.color, false)} hover:bg-white/80`
                      }
                    `}
                    title={`Switch to ${tab.label} view`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {tab.label}
                  </button>
                  
                  {/* Three Dots Menu Button */}
                  <div className="relative ml-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
                      onClick={(e) => handleMenuClick(tab.id, e)}
                      title={`Open menu for ${tab.label}`}
                    >
                      <MoreVertical className="h-4 w-4 text-slate-500" />
                    </Button>

                    {/* Popup Menu */}
                    {isPopupVisible && (
                      <div 
                        className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 min-w-[200px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Menu Items */}
                        {getTabMenuItems(tab.id).map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <button 
                              key={item.label}
                              className="w-full px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors border-b border-slate-50 last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
                              onClick={() => handleMenuAction(item.action)}
                              title={item.label}
                            >
                              <ItemIcon className="h-4 w-4 text-slate-400" />
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
} 