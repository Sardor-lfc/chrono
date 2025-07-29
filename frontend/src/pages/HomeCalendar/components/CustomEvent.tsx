"use client";

import React from 'react';
import { Edit, Trash2 } from "lucide-react";
import { CalendarEvent } from "@/types/calendar-types";

interface CustomEventProps {
  event: CalendarEvent;
  onEdit: (data: any) => void;
  onDelete: (id: number) => void;
}

export default function CustomEvent({ event, onEdit, onDelete }: CustomEventProps) {
  const entityType = event.resource?.type;
  const hasId = event.resource?.data?.id;
  
  const getDisplayTitle = () => {
    switch (entityType) {
      case 'activity':
        return event.resource?.data?.category || event.title;
      case 'client':
        return event.resource?.data?.client || event.title;
      case 'project':
        return event.resource?.data?.project || event.title;
      case 'task':
        return event.resource?.data?.task || event.title;
      case 'session':
        return event.resource?.data?.type || event.title;
      default:
        return event.title;
    }
  };

  const handleEdit = () => {
    onEdit(event.resource?.data);
  };

  const handleDelete = () => {
    const id = event.resource?.data?.id;
    if (id) {
      onDelete(id);
    }
  };
  
  return (
    <div className="h-full w-full flex items-center justify-between p-1 text-xs">
      <div className="flex-1 min-w-0">
        <div className="truncate font-medium">
          {getDisplayTitle()}
        </div>
        <div className="truncate text-[10px] opacity-75">
          {event.resource?.data?.startTime} - {event.resource?.data?.endTime}
        </div>
      </div>
      
      {hasId && (
        <div className="flex gap-1 ml-1">
          <button
            className="p-1 hover:bg-white/20 rounded transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
            title="Edit"
          >
            <Edit size={10} className="text-white" />
          </button>
          <button
            className="p-1 hover:bg-white/20 rounded transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
            title="Delete"
          >
            <Trash2 size={10} className="text-white" />
          </button>
        </div>
      )}
    </div>
  );
} 