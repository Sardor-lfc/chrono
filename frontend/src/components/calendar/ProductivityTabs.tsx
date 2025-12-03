"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { PRODUCTIVITY_TABS, TAB_MENU_ITEMS } from './constants';
import { getTabColorClasses } from './utils';
import { TabType, MenuAction } from './types';
import { useTheme } from "@/contexts/ThemeContext";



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

  // Track which tab's menu is currently open (if any)
  const [showPopup, setShowPopup] = React.useState(false);
  const [activePopupTab, setActivePopupTab] = React.useState<string | null>(null);

  /**
   * Handle Tab Click
   *
   * When user clicks a tab:
   * 1. Switch to that tab
   * 2. Close any open menus
   */
  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    closePopupMenu();
  };

  /**
   * Handle Menu Button Click
   *
   * When user clicks the three-dot menu:
   * - If menu is already open → close it
   * - If menu is closed → open it
   */
  const handleMenuClick = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Don't trigger the tab click

    if (activePopupTab === tabId && showPopup) {
      closePopupMenu();
    } else {
      openPopupMenu(tabId);
    }
  };

  /**
   * Handle Menu Item Selection
   *
   * When user clicks an action in the menu:
   * 1. Close the menu
   * 2. Execute the action
   */
  const handleMenuItemClick = (action: string) => {
    closePopupMenu();
    onMenuAction(action);
  };

  /**
   * Helper: Open Popup Menu
   */
  const openPopupMenu = (tabId: string) => {
    setActivePopupTab(tabId);
    setShowPopup(true);
  };

  /**
   * Helper: Close Popup Menu
   */
  const closePopupMenu = () => {
    setShowPopup(false);
    setActivePopupTab(null);
  };

  /**
   * Auto-close menu when clicking outside
   * This effect adds a click listener to the document when menu is open
   */
  React.useEffect(() => {
    if (!showPopup) return; // Only add listener if menu is open

    const handleClickOutside = () => closePopupMenu();

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showPopup]);

  return (
    <div className="px-4 py-2">
      <div className="w-full">
        {/* Main tabs container - holds all the productivity tabs */}
        <div
          className="flex gap-2 backdrop-blur-sm rounded-2xl p-2 border justify-between items-center"
          style={{
            backgroundColor: themeColors.background + 'CC',
            borderColor: themeColors.secondary + '40'
          }}
        >
          <div className="flex gap-2">
            {/* Loop through each tab and render it */}
            {PRODUCTIVITY_TABS.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              const isPopupVisible = showPopup && activePopupTab === tab.id;
              const menuItems = TAB_MENU_ITEMS[tab.id as TabType];

              return (
                <div key={tab.id} className="relative flex items-center">
                  {/* Tab Button - click to filter calendar data */}
                  <button
                    onClick={() => handleTabClick(tab.id)}
                    className="flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300"
                    style={{
                      backgroundColor: isActive ? themeColors.primary : 'transparent',
                      color: isActive ? '#FFFFFF' : themeColors.secondary,
                      boxShadow: isActive ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
                    }}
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
                      className="h-8 w-8 p-0 rounded-full"
                      onClick={(e) => handleMenuClick(tab.id, e)}
                      title={`Open menu for ${tab.label}`}
                      style={{
                        color: themeColors.secondary
                      }}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>

                    {/* Popup Menu - shows when three dots are clicked */}
                    {isPopupVisible && (
                      <div
                        className="absolute left-full top-1/2 -translate-y-1/2 ml-2 border rounded-xl shadow-xl z-50 min-w-[200px]"
                        style={{
                          backgroundColor: themeColors.background,
                          borderColor: themeColors.secondary + '40'
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Menu Items - different for each tab */}
                        {menuItems.map((item, index) => {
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