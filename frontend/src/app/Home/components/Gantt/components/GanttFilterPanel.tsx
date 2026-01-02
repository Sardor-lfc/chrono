// filter bar that shows below header when toggled
// search, group by, and type visibility toggles

import React from 'react';
import { Search, LayoutGrid, Eye, EyeOff } from 'lucide-react';
import { EntryType, GanttGroupMode } from '../types';
import { ENTRY_TYPE_COLORS, ENTRY_TYPE_LABELS } from '../constants';

interface GanttFilterPanelProps {
  themeColors: { primary: string; secondary: string; background: string };
  searchQuery: string;
  groupMode: GanttGroupMode;
  visibleTypes: EntryType[];
  onSearchChange: (query: string) => void;
  onGroupModeChange: (mode: GanttGroupMode) => void;
  onToggleType: (type: EntryType) => void;
}

export function GanttFilterPanel({
  themeColors,
  searchQuery,
  groupMode,
  visibleTypes,
  onSearchChange,
  onGroupModeChange,
  onToggleType
}: GanttFilterPanelProps) {
  const allTypes = Object.keys(ENTRY_TYPE_COLORS) as EntryType[];

  return (
    <div
      className="flex items-center gap-4 px-4 py-3 border-b"
      style={{
        borderColor: themeColors.secondary + '30',
        backgroundColor: themeColors.secondary + '05'
      }}
    >
      {/* search input */}
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <input
          type="text"
          placeholder="Search items..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="px-3 py-1.5 text-sm border rounded-md w-56"
          style={{
            borderColor: themeColors.secondary + '40',
            backgroundColor: themeColors.background
          }}
        />
      </div>

      {/* group by dropdown */}
      <div className="flex items-center gap-2">
        <LayoutGrid className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <select
          value={groupMode}
          onChange={e => onGroupModeChange(e.target.value as GanttGroupMode)}
          className="px-3 py-1.5 text-sm border rounded-md"
          style={{ borderColor: themeColors.secondary + '40' }}
        >
          <option value="type">Group by Type</option>
          <option value="project">Group by Project</option>
          <option value="date">Group by Date</option>
        </select>
      </div>

      {/* type toggle buttons */}
      <div className="flex items-center gap-2 ml-4">
        <span className="text-xs" style={{ color: themeColors.secondary }}>Show:</span>
        {allTypes.map(type => {
          const isVisible = visibleTypes.includes(type);
          const typeColor = ENTRY_TYPE_COLORS[type];

          return (
            <button
              key={type}
              onClick={() => onToggleType(type)}
              className="flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-all"
              style={{
                backgroundColor: isVisible ? typeColor + '20' : themeColors.secondary + '10',
                color: isVisible ? typeColor : themeColors.secondary,
                opacity: isVisible ? 1 : 0.6
              }}
            >
              {isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              {ENTRY_TYPE_LABELS[type]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
