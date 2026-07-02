// left sidebar showing groups and their items
// collapsible groups with item list

import React from 'react';
import {
  ChevronDown,
  ChevronRight,
  Calendar,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video,
  ListChecks
} from 'lucide-react';
import { GanttGroup, GanttItem, GanttConfig, EntryType } from '../types';
import { formatTime } from '../utils';
import type { ThemeColors } from '@/contexts/ThemeContext';

// icons for each entry type
const TYPE_ICONS: Record<EntryType, React.ReactNode> = {
  activity: <Activity className="w-4 h-4" />,
  client: <Users className="w-4 h-4" />,
  project: <FolderKanban className="w-4 h-4" />,
  task: <CheckSquare className="w-4 h-4" />,
  session: <Video className="w-4 h-4" />,
  planning_task: <ListChecks className="w-4 h-4" />
};

interface GanttSidebarProps {
  themeColors: ThemeColors;
  config: GanttConfig;
  groups: GanttGroup[];
  collapsedGroups: Set<string>;
  selectedItem: GanttItem | null;
  onToggleGroup: (groupId: string) => void;
  onSelectItem: (item: GanttItem) => void;
}

export function GanttSidebar({
  themeColors,
  config,
  groups,
  collapsedGroups,
  selectedItem,
  onToggleGroup,
  onSelectItem
}: GanttSidebarProps) {
  return (
    <div
      className="flex-shrink-0 border-r overflow-y-auto"
      style={{
        width: config.sidebarWidth,
        borderColor: themeColors.secondary + '30'
      }}
    >
      {/* sticky header */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-3 sm:px-4 border-b"
        style={{
          height: config.headerHeight,
          backgroundColor: themeColors.background,
          borderColor: themeColors.secondary + '30'
        }}
      >
        <span className="font-medium text-sm" style={{ color: themeColors.secondary }}>
          Items
        </span>
        <span className="text-xs" style={{ color: themeColors.secondary }}>
          {groups.length} groups
        </span>
      </div>

      {/* empty state */}
      {groups.length === 0 ? (
        <EmptyState themeColors={themeColors} />
      ) : (
        // group list
        groups.map(group => (
          <GroupSection
            key={group.id}
            group={group}
            themeColors={themeColors}
            config={config}
            isCollapsed={collapsedGroups.has(group.id)}
            selectedItem={selectedItem}
            onToggle={() => onToggleGroup(group.id)}
            onSelectItem={onSelectItem}
          />
        ))
      )}
    </div>
  );
}

// empty state when no items match filters
function EmptyState({ themeColors }: { themeColors: ThemeColors }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Calendar className="w-12 h-12 mb-3" style={{ color: themeColors.secondary + '40' }} />
      <p className="text-sm text-center" style={{ color: themeColors.secondary }}>
        No items found for this period
      </p>
    </div>
  );
}

// single group with header and items
function GroupSection({
  group,
  themeColors,
  config,
  isCollapsed,
  selectedItem,
  onToggle,
  onSelectItem
}: {
  group: GanttGroup;
  themeColors: ThemeColors;
  config: GanttConfig;
  isCollapsed: boolean;
  selectedItem: GanttItem | null;
  onToggle: () => void;
  onSelectItem: (item: GanttItem) => void;
}) {
  return (
    <div>
      {/* group header - clickable to collapse */}
      <div
        className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-opacity-80 transition-colors"
        style={{ backgroundColor: group.color + '12' }}
        onClick={onToggle}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: group.color }} />
        ) : (
          <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: group.color }} />
        )}
        <div
          className="w-3 h-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: group.color }}
        />
        <span className="font-medium text-sm truncate" style={{ color: themeColors.primary }}>
          {group.name}
        </span>
        <span className="text-xs ml-auto flex-shrink-0" style={{ color: themeColors.secondary }}>
          {group.items.length}
        </span>
      </div>

      {/* items list when expanded */}
      {!isCollapsed && group.items.map(item => (
        <SidebarItem
          key={item.id}
          item={item}
          themeColors={themeColors}
          config={config}
          isSelected={selectedItem?.id === item.id}
          onSelect={() => onSelectItem(item)}
        />
      ))}
    </div>
  );
}

// single item row in sidebar
function SidebarItem({
  item,
  themeColors,
  config,
  isSelected,
  onSelect
}: {
  item: GanttItem;
  themeColors: ThemeColors;
  config: GanttConfig;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      className="flex items-center gap-2 px-3 sm:px-4 py-2 cursor-pointer transition-colors hover:bg-opacity-50"
      style={{
        height: config.rowHeight,
        backgroundColor: isSelected ? themeColors.primary + '10' : 'transparent',
        borderLeft: isSelected ? `3px solid ${item.color}` : '3px solid transparent'
      }}
      onClick={onSelect}
    >
      <div className="flex-shrink-0" style={{ color: item.color }}>
        {TYPE_ICONS[item.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm truncate" style={{ color: themeColors.primary }}>
          {item.title}
        </div>
        <div className="text-xs truncate" style={{ color: themeColors.secondary }}>
          {formatTime(item.startDate)} - {formatTime(item.endDate)}
        </div>
      </div>
    </div>
  );
}
