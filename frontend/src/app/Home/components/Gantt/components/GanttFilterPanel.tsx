import React, { useMemo } from 'react';
import { Search, LayoutGrid, Eye, EyeOff } from 'lucide-react';
import { EntryType, GanttGroupMode } from '../types';
import { ENTRY_TYPE_COLORS } from '../constants';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface GanttFilterPanelProps {
  themeColors: ThemeColors;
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
  const { t } = useTranslation();
  const allTypes = Object.keys(ENTRY_TYPE_COLORS) as EntryType[];

  const typeLabels = useMemo((): Record<EntryType, string> => ({
    activity: t.home.tabs.activity,
    client: t.home.tabs.clients,
    project: t.home.tabs.projects,
    task: t.home.tabs.tasks,
    session: t.home.tabs.sessions,
    planning_task: 'Planning Tasks'
  }), [t]);

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-3 sm:px-4 py-2 sm:py-3 border-b"
      style={{
        borderColor: themeColors.secondary + '30',
        backgroundColor: themeColors.secondary + '05'
      }}
    >
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 flex-shrink-0" style={{ color: themeColors.secondary }} />
        <input
          type="text"
          placeholder={t.home.gantt.searchPlaceholder}
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="px-3 py-1.5 text-sm border rounded-md w-full sm:w-56"
          style={{
            borderColor: themeColors.secondary + '40',
            backgroundColor: themeColors.background
          }}
        />
      </div>

      <div className="flex items-center gap-2">
        <LayoutGrid className="w-4 h-4 flex-shrink-0" style={{ color: themeColors.secondary }} />
        <select
          value={groupMode}
          onChange={e => onGroupModeChange(e.target.value as GanttGroupMode)}
          className="px-3 py-1.5 text-sm border rounded-md"
          style={{ borderColor: themeColors.secondary + '40' }}
        >
          <option value="type">{t.home.gantt.groupByType}</option>
          <option value="project">{t.home.gantt.groupByProject}</option>
          <option value="date">{t.home.gantt.groupByDate}</option>
        </select>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 sm:ml-4 flex-wrap">
        <span className="text-xs" style={{ color: themeColors.secondary }}>{t.home.gantt.show}</span>
        {allTypes.map(type => {
          const isVisible = visibleTypes.includes(type);
          const typeColor = ENTRY_TYPE_COLORS[type];

          return (
            <button
              key={type}
              onClick={() => onToggleType(type)}
              className="flex items-center gap-1 px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs rounded-md transition-all"
              style={{
                backgroundColor: isVisible ? typeColor + '20' : themeColors.secondary + '10',
                color: isVisible ? typeColor : themeColors.secondary,
                opacity: isVisible ? 1 : 0.6
              }}
            >
              {isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              {typeLabels[type]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
