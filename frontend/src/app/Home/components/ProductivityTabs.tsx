"use client";

import React, { useCallback, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { MoreVertical, Activity, Users, FolderKanban, CheckSquare, Video, Plus, Copy, Repeat, CalendarDays, RefreshCw } from "lucide-react";
import { ENTRY_TYPE_COLORS } from './constants';
import { TabType, MenuItem } from '../types';
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext";

// maps tab id to entry type for color lookup
const TAB_TO_ENTRY_TYPE: Record<string, string> = {
  'Activity': 'activity',
  'Clients': 'client',
  'Projects': 'project',
  'Tasks': 'task',
};

interface ProductivityTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onMenuAction: (action: string) => void;
}

export default function ProductivityTabs({
  activeTab,
  onTabChange,
  onMenuAction
}: ProductivityTabsProps) {
  const { themeColors } = useTheme();
  const { t } = useTranslation();
  const [showPopup, setShowPopup] = React.useState(false);
  const [activePopupTab, setActivePopupTab] = React.useState<string | null>(null);

  const productivityTabs = useMemo(() => [
    { id: 'Activity', label: t.home.tabs.activity, icon: Activity, color: 'blue' },
    { id: 'Clients', label: t.home.tabs.clients, icon: Users, color: 'emerald' },
    { id: 'Projects', label: t.home.tabs.projects, icon: FolderKanban, color: 'purple' },
    { id: 'Tasks', label: t.home.tabs.tasks, icon: CheckSquare, color: 'amber' },
  ], [t]);

  const tabMenuItems = useMemo((): Record<TabType, MenuItem[]> => ({
    Activity: [
      { label: t.home.menu.addActivity, icon: Plus, action: 'addActivity' },
      { label: t.home.menu.templates, icon: Repeat, action: 'templates' },
      { label: t.home.menu.copyPreviousDay, icon: Copy, action: 'copyPreviousDay' },
      { label: t.home.menu.copyPreviousWeek, icon: Copy, action: 'copyPreviousWeek' },
      { label: t.home.menu.connectedCalendars, icon: CalendarDays, action: 'calendarFeeds' },
      { label: t.home.menu.addPlannedSession, icon: Video, action: 'addPlannedSession' },
      { label: t.home.menu.addPlanSchedule, icon: Plus, action: 'addPlanSchedule' },
      { label: t.home.menu.refreshSchedule, icon: RefreshCw, action: 'refreshSchedule' }
    ],
    Clients: [
      { label: t.home.menu.addClientMeeting, icon: Plus, action: 'addClient' },
      { label: t.home.menu.newClientCall, icon: Video, action: 'addClient' }
    ],
    Projects: [
      { label: t.home.menu.addProjectTask, icon: Plus, action: 'addProject' },
      { label: t.home.menu.projectReview, icon: CheckSquare, action: 'addProject' }
    ],
    Tasks: [
      { label: t.home.menu.addTask, icon: Plus, action: 'addTask' },
      { label: t.home.menu.quickTask, icon: Plus, action: 'addTask' }
    ],
  }), [t]);

  // closes the dropdown menu
  const closePopupMenu = useCallback(() => {
    setShowPopup(false);
    setActivePopupTab(null);
  }, []);

  // opens the dropdown menu for a specific tab
  const openPopupMenu = useCallback((tabId: string) => {
    setActivePopupTab(tabId);
    setShowPopup(true);
  }, []);

  // when you click a tab, switch to it and close any open menu
  const handleTabClick = useCallback((tabId: string) => {
    onTabChange(tabId);
    closePopupMenu();
  }, [onTabChange, closePopupMenu]);

  // toggle the menu when clicking the three dots
  const handleMenuClick = useCallback((tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePopupTab === tabId && showPopup) {
      closePopupMenu();
    } else {
      openPopupMenu(tabId);
    }
  }, [activePopupTab, showPopup, closePopupMenu, openPopupMenu]);

  // when you pick an item from the menu
  const handleMenuItemClick = useCallback((action: string) => {
    closePopupMenu();
    onMenuAction(action);
  }, [closePopupMenu, onMenuAction]);

  // close menu when clicking anywhere outside
  React.useEffect(() => {
    if (!showPopup) return;

    const handleClickOutside = () => closePopupMenu();
    document.addEventListener('click', handleClickOutside);

    return () => document.removeEventListener('click', handleClickOutside);
  }, [showPopup, closePopupMenu]);

  return (
    <div className="px-2 sm:px-4 py-2">
      <div className="w-full">
        <div
          className="flex backdrop-blur-sm rounded-2xl p-1.5 sm:p-2 border items-center overflow-x-auto"
          style={{
            backgroundColor: themeColors.background + 'CC',
            borderColor: themeColors.secondary + '40'
          }}
        >
          <div className="flex gap-1 sm:gap-2">
            {productivityTabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              const isPopupVisible = showPopup && activePopupTab === tab.id;
              const menuItems = tabMenuItems[tab.id as TabType];

              return (
                <div key={tab.id} className="relative flex items-center flex-shrink-0">
                  <button
                    onClick={() => handleTabClick(tab.id)}
                    className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-300"
                    style={{
                      backgroundColor: isActive ? themeColors.primary : 'transparent',
                      color: isActive ? '#FFFFFF' : themeColors.secondary,
                      boxShadow: isActive ? '0 4px 6px #0000001a' : 'none'
                    }}
                    title={`Switch to ${tab.label} view`}
                  >
                    <div
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: ENTRY_TYPE_COLORS[TAB_TO_ENTRY_TYPE[tab.id]] }}
                    />
                    <IconComponent className="h-4 w-4 flex-shrink-0" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>

                  <div className="relative ml-0.5 sm:ml-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 sm:h-8 sm:w-8 p-0 rounded-full"
                      onClick={(e) => handleMenuClick(tab.id, e)}
                      title={`Open menu for ${tab.label}`}
                      style={{ color: themeColors.secondary }}
                    >
                      <MoreVertical className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Button>

                    {isPopupVisible && (
                      <div
                        className="absolute top-full mt-1 right-0 sm:left-full sm:top-1/2 sm:-translate-y-1/2 sm:mt-0 sm:ml-2 border rounded-xl shadow-xl z-50 min-w-[180px] sm:min-w-[200px]"
                        style={{
                          backgroundColor: themeColors.background,
                          borderColor: themeColors.secondary + '40'
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {menuItems.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <button
                              key={item.label}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm flex items-center gap-3 transition-colors border-b last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
                              onClick={() => handleMenuItemClick(item.action)}
                              title={item.label}
                              style={{
                                color: themeColors.secondary,
                                borderColor: themeColors.secondary + '20',
                                backgroundColor: 'transparent'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = themeColors.secondary + '10';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                              }}
                            >
                              <ItemIcon
                                className="h-4 w-4"
                                style={{ color: themeColors.secondary + '80' }}
                              />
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
