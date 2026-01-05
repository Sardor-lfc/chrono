// handles all the drag and drop logic for moving events around
// tracks mouse position, calculates new times, and triggers updates

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { GanttItem, GanttConfig } from '../types';
import { differenceInMinutes, addMinutes, setHours, setMinutes, format } from 'date-fns';

interface DragState {
  item: GanttItem;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  offsetX: number;
  offsetY: number;
}

// info about where the item will land if dropped now
export interface DropPreviewInfo {
  targetDay: Date;
  startTime: Date;
  endTime: Date;
  dayIndex: number;
  // position in pixels for rendering the preview slot
  snappedLeft: number;
  snappedTop: number;
  height: number;
  // formatted strings for display
  timeLabel: string;
}

interface UseGanttDragProps {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  onEventUpdate: (item: GanttItem, newStart: Date, newEnd: Date) => Promise<void>;
  // snap to 15 minute intervals by default
  snapMinutes?: number;
}

export function useGanttDrag({ days, dayWidth, config, onEventUpdate, snapMinutes = 15 }: UseGanttDragProps) {
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // snap a minute value to the nearest interval (e.g. 15 min blocks)
  const snapToInterval = useCallback((minutes: number): number => {
    return Math.round(minutes / snapMinutes) * snapMinutes;
  }, [snapMinutes]);

  // figure out new date/time based on where user dropped the bar
  // also used for calculating preview during drag
  const calculateNewTimes = useCallback((dropX: number, dropY: number, item: GanttItem, shouldSnap = false) => {
    // which day column did they drop on
    const dayIndex = Math.max(0, Math.min(days.length - 1, Math.floor(dropX / dayWidth)));
    const targetDay = days[dayIndex];

    // what hour/minute from vertical position
    const hourDecimal = Math.max(0, Math.min(23.99, dropY / config.rowHeight));
    let hours = Math.floor(hourDecimal);
    let minutes = Math.round((hourDecimal - hours) * 60);

    // snap to interval if requested (for preview, we snap so user sees exact slot)
    if (shouldSnap) {
      const totalMinutes = hours * 60 + minutes;
      const snappedTotal = snapToInterval(totalMinutes);
      hours = Math.floor(snappedTotal / 60);
      minutes = snappedTotal % 60;
      // handle edge case where snap goes to 24:00
      if (hours >= 24) {
        hours = 23;
        minutes = 45;
      }
    }

    // build the new start time
    let newStart = new Date(targetDay);
    newStart = setHours(newStart, hours);
    newStart = setMinutes(newStart, minutes);

    // keep the same duration
    const durationMinutes = differenceInMinutes(item.endDate, item.startDate);
    const newEnd = addMinutes(newStart, durationMinutes);

    return { newStart, newEnd, dayIndex, targetDay };
  }, [days, dayWidth, config.rowHeight, snapToInterval]);

  // user started dragging a bar
  const handleDragStart = useCallback((
    e: React.MouseEvent,
    item: GanttItem,
    barLeft: number,
    barTop: number
  ) => {
    e.preventDefault();
    e.stopPropagation();

    // remember where they clicked relative to bar position
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setDragState({
      item,
      startX: mouseX,
      startY: mouseY,
      currentX: mouseX,
      currentY: mouseY,
      offsetX: mouseX - barLeft,
      offsetY: mouseY - barTop
    });
    setIsDragging(true);
  }, []);

  // user is moving the mouse while dragging
  const handleDragMove = useCallback((e: MouseEvent) => {
    if (!dragState || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setDragState(prev => prev ? {
      ...prev,
      currentX: mouseX,
      currentY: mouseY
    } : null);
  }, [dragState]);

  // user released the mouse - time to update the event
  const handleDragEnd = useCallback(async (e: MouseEvent) => {
    if (!dragState || !containerRef.current) {
      setIsDragging(false);
      setDragState(null);
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const dropX = e.clientX - rect.left - dragState.offsetX;
    const dropY = e.clientY - rect.top - dragState.offsetY;

    // only update if they actually moved it somewhere
    const movedEnough = Math.abs(dragState.currentX - dragState.startX) > 5 ||
                        Math.abs(dragState.currentY - dragState.startY) > 5;

    if (movedEnough) {
      // use snapping here too so the actual drop matches what the preview showed
      const { newStart, newEnd } = calculateNewTimes(dropX, dropY, dragState.item, true);

      // call the update handler
      try {
        await onEventUpdate(dragState.item, newStart, newEnd);
      } catch (error) {
        console.error('Failed to update event after drag:', error);
      }
    }

    setIsDragging(false);
    setDragState(null);
  }, [dragState, calculateNewTimes, onEventUpdate]);

  // attach global mouse listeners when dragging
  useEffect(() => {
    if (!isDragging) return;

    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);

    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  // get position for the ghost preview while dragging
  const getGhostPosition = useCallback(() => {
    if (!dragState) return null;

    return {
      left: dragState.currentX - dragState.offsetX,
      top: dragState.currentY - dragState.offsetY
    };
  }, [dragState]);

  // calculate drop preview - shows where the item will land with snapping
  // this gives user visual feedback of the exact time slot before they drop
  const dropPreview = useMemo((): DropPreviewInfo | null => {
    if (!dragState) return null;

    const dropX = dragState.currentX - dragState.offsetX;
    const dropY = dragState.currentY - dragState.offsetY;

    // use snapping so user sees the exact slot they'll land on
    const { newStart, newEnd, dayIndex, targetDay } = calculateNewTimes(dropX, dropY, dragState.item, true);

    // calculate the snapped pixel position
    const startHour = newStart.getHours();
    const startMinute = newStart.getMinutes();
    const snappedTop = (startHour + startMinute / 60) * config.rowHeight;
    const snappedLeft = dayIndex * dayWidth + 2;

    // height based on duration
    const durationMinutes = differenceInMinutes(newEnd, newStart);
    const height = Math.max(20, (durationMinutes / 60) * config.rowHeight);

    // format the time label like "10:30 - 11:45"
    const timeLabel = `${format(newStart, 'HH:mm')} - ${format(newEnd, 'HH:mm')}`;

    return {
      targetDay,
      startTime: newStart,
      endTime: newEnd,
      dayIndex,
      snappedLeft,
      snappedTop,
      height,
      timeLabel
    };
  }, [dragState, calculateNewTimes, config.rowHeight, dayWidth]);

  return {
    isDragging,
    draggedItem: dragState?.item || null,
    ghostPosition: getGhostPosition(),
    dropPreview,
    containerRef,
    handleDragStart
  };
}
