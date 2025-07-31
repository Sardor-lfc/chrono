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

interface ProductivityTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onMenuAction: (action: string) => void;
}

const productivityTabs = [
  { id: 'Activity', label: 'Activity', icon: Activity, color: 'blue' },
  { id: 'Clients', label: 'Clients', icon: Users, color: 'emerald' },
  { id: 'Projects', label: 'Projects', icon: FolderKanban, color: 'purple' },
  { id: 'Tasks', label: 'Tasks', icon: CheckSquare, color: 'amber' },
  { id: 'Sessions', label: 'Sessions', icon: Video, color: 'rose' },
];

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
  const [showPopup, setShowPopup] = React.useState(false);
  const [activePopupTab, setActivePopupTab] = React.useState<string | null>(null);

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setActivePopupTab(null);
    setShowPopup(false);
  };

  const handleMenuClick = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePopupTab === tabId && showPopup) {
      setShowPopup(false);
      setActivePopupTab(null);
    } else {
      setActivePopupTab(tabId);
      setShowPopup(true);
    }
  };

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
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-2xl p-2 border border-slate-200/60 justify-between items-center">
          <div className="flex gap-2">
            {productivityTabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              const isPopupVisible = showPopup && activePopupTab === tab.id;

              return (
                <div key={tab.id} className="relative flex items-center">
                  <button
                    onClick={() => handleTabClick(tab.id)}
                    className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300
                      ${isActive 
                        ? `${getTabColor(tab.color, true)} shadow-lg shadow-current/20` 
                        : `${getTabColor(tab.color, false)} hover:bg-white/80`
                      }
                    `}
                  >
                    <IconComponent className="h-4 w-4" />
                    {tab.label}
                  </button>
                  
                  {/* Three Dots Button + Popup */}
                  <div className="relative ml-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-slate-100 rounded-full"
                      onClick={(e) => handleMenuClick(tab.id, e)}
                    >
                      <MoreVertical className="h-4 w-4 text-slate-500" />
                    </Button>

                    {/* Popup to the right of the button */}
                    {isPopupVisible && (
                      <div 
                        className="absolute left-full top-1/2 -translate-y-1/2 ml-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 min-w-[200px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {getTabMenuItems(tab.id).map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <button 
                              key={item.label}
                              className="w-full px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors border-b border-slate-50 last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
                              onClick={() => handleMenuAction(item.action)}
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