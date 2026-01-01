"use client";

import React, { useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { PRODUCTIVITY_TABS, TAB_MENU_ITEMS, ENTRY_TYPE_COLORS } from './constants';
import { TabType } from '../types';
import { useTheme } from "@/contexts/ThemeContext";

// maps tab id to entry type for color lookup
const TAB_TO_ENTRY_TYPE: Record<string, string> = {
  'Activity': 'activity',
  'Clients': 'client',
  'Projects': 'project',
  'Tasks': 'task',
  'Sessions': 'session',
};

interface ProductivityTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onMenuAction: (action: string) => void;
}

// tabs that let you switch between activity, client, project, task, session views
export default function ProductivityTabs({
  activeTab,
  onTabChange,
  onMenuAction
}: ProductivityTabsProps) {
  const { themeColors } = useTheme();
  const [showPopup, setShowPopup] = React.useState(false);
  const [activePopupTab, setActivePopupTab] = React.useState<string | null>(null);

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
    <div className="px-4 py-2">
      <div className="w-full">
        <div
          className="flex gap-2 backdrop-blur-sm rounded-2xl p-2 border justify-between items-center"
          style={{
            backgroundColor: themeColors.background + 'CC',
            borderColor: themeColors.secondary + '40'
          }}
        >
          <div className="flex gap-2">
            {PRODUCTIVITY_TABS.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              const isPopupVisible = showPopup && activePopupTab === tab.id;
              const menuItems = TAB_MENU_ITEMS[tab.id as TabType];

              return (
                <div key={tab.id} className="relative flex items-center">
                  <button
                    onClick={() => handleTabClick(tab.id)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300"
                    style={{
                      backgroundColor: isActive ? themeColors.primary : 'transparent',
                      color: isActive ? '#FFFFFF' : themeColors.secondary,
                      boxShadow: isActive ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
                    }}
                    title={`Switch to ${tab.label} view`}
                  >
                    {/* colored dot showing entry type color */}
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: ENTRY_TYPE_COLORS[TAB_TO_ENTRY_TYPE[tab.id]] }}
                    />
                    <IconComponent className="h-4 w-4" />
                    {tab.label}
                  </button>

                  <div className="relative ml-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 rounded-full"
                      onClick={(e) => handleMenuClick(tab.id, e)}
                      title={`Open menu for ${tab.label}`}
                      style={{ color: themeColors.secondary }}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>

                    {isPopupVisible && (
                      <div
                        className="absolute left-full top-1/2 -translate-y-1/2 ml-2 border rounded-xl shadow-xl z-50 min-w-[200px]"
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
                              className="w-full px-4 py-3 text-sm flex items-center gap-3 transition-colors border-b last:border-b-0 first:rounded-t-xl last:rounded-b-xl"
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
