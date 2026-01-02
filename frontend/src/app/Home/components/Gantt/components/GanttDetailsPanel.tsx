// right side panel showing selected item details

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  X,
  Calendar,
  Clock,
  MoreHorizontal,
  Activity,
  Users,
  FolderKanban,
  CheckSquare,
  Video
} from 'lucide-react';
import { GanttItem, EntryType } from '../types';
import { CalendarEvent } from '../../../types';
import { formatDate, formatTime, getDurationText } from '../utils';

// icons for entry types
const TYPE_ICONS: Record<EntryType, React.ReactNode> = {
  activity: <Activity className="w-4 h-4" />,
  client: <Users className="w-4 h-4" />,
  project: <FolderKanban className="w-4 h-4" />,
  task: <CheckSquare className="w-4 h-4" />,
  session: <Video className="w-4 h-4" />
};

interface GanttDetailsPanelProps {
  themeColors: { primary: string; secondary: string; background: string };
  item: GanttItem;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
}

export function GanttDetailsPanel({
  themeColors,
  item,
  onClose,
  onEdit
}: GanttDetailsPanelProps) {
  return (
    <div
      className="flex-shrink-0 border-l overflow-y-auto"
      style={{
        width: 320,
        borderColor: themeColors.secondary + '30'
      }}
    >
      {/* panel header */}
      <div
        className="sticky top-0 flex items-center justify-between px-4 py-3 border-b"
        style={{
          backgroundColor: themeColors.background,
          borderColor: themeColors.secondary + '30'
        }}
      >
        <span className="font-semibold" style={{ color: themeColors.primary }}>
          Details
        </span>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="p-4 space-y-4">
        {/* title and type badge */}
        <div>
          <h3 className="text-lg font-semibold mb-2" style={{ color: themeColors.primary }}>
            {item.title}
          </h3>
          <Badge
            className="capitalize"
            style={{
              backgroundColor: item.color + '20',
              color: item.color
            }}
          >
            {TYPE_ICONS[item.type]}
            <span className="ml-1">{item.type}</span>
          </Badge>
        </div>

        {/* date/time info */}
        <div
          className="p-3 rounded-lg space-y-2"
          style={{ backgroundColor: themeColors.secondary + '10' }}
        >
          <InfoRow
            icon={<Calendar className="w-4 h-4" />}
            label="Date"
            value={formatDate(item.startDate)}
            themeColors={themeColors}
          />
          <InfoRow
            icon={<Clock className="w-4 h-4" />}
            label="Time"
            value={`${formatTime(item.startDate)} - ${formatTime(item.endDate)}`}
            themeColors={themeColors}
          />
          <InfoRow
            icon={<MoreHorizontal className="w-4 h-4" />}
            label="Duration"
            value={getDurationText(item.startDate, item.endDate)}
            themeColors={themeColors}
          />
        </div>

        {/* optional fields */}
        {item.project && (
          <DetailField
            label="Project"
            value={item.project}
            themeColors={themeColors}
          />
        )}

        {item.status && (
          <DetailField
            label="Status"
            value={item.status}
            themeColors={themeColors}
          />
        )}

        {item.description && (
          <DetailField
            label="Description"
            value={item.description}
            themeColors={themeColors}
          />
        )}

        {/* edit button */}
        <Button
          className="w-full mt-4"
          style={{ backgroundColor: themeColors.primary }}
          onClick={() => onEdit(item.originalEvent)}
        >
          Edit Item
        </Button>
      </div>
    </div>
  );
}

// row in the info card
function InfoRow({
  icon,
  label,
  value,
  themeColors
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  themeColors: { primary: string; secondary: string };
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span style={{ color: themeColors.secondary }}>{icon}</span>
      <span style={{ color: themeColors.secondary }}>{label}:</span>
      <span style={{ color: themeColors.primary }}>{value}</span>
    </div>
  );
}

// simple label + value field
function DetailField({
  label,
  value,
  themeColors
}: {
  label: string;
  value: string;
  themeColors: { primary: string; secondary: string };
}) {
  return (
    <div>
      <span className="text-sm" style={{ color: themeColors.secondary }}>{label}</span>
      <p className="text-sm font-medium mt-1" style={{ color: themeColors.primary }}>
        {value}
      </p>
    </div>
  );
}
