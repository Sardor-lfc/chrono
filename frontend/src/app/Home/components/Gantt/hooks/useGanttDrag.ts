// handles all the drag and drop logic for moving events around
// tracks mouse position, calculates new times, and triggers updates

import { useState, useCallback, useRef, useEffect } from 'react';
import { GanttItem, GanttConfig } from '../types';
import { differenceInMinutes, addMinutes, setHours, setMinutes } from 'date-fns';

interface DragState {
  item: GanttItem;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  offsetX: number;
  offsetY: number;
}

interface UseGanttDragProps {
  days: Date[];
  dayWidth: number;
  config: GanttConfig;
  onEventUpdate: (item: GanttItem, newStart: Date, newEnd: Date) => Promise<void>;
}

export function useGanttDrag({ days, dayWidth, config, onEventUpdate }: UseGanttDragProps) {
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // figure out new date/time based on where user dropped the bar
  const calculateNewTimes = useCallback((dropX: number, dropY: number, item: GanttItem) => {
    // which day column did they drop on
    const dayIndex = Math.max(0, Math.min(days.length - 1, Math.floor(dropX / dayWidth)));
    const targetDay = days[dayIndex];

    // what hour/minute from vertical position
    const hourDecimal = Math.max(0, Math.min(23.99, dropY / config.rowHeight));
    const hours = Math.floor(hourDecimal);
    const minutes = Math.round((hourDecimal - hours) * 60);

    // build the new start time
    let newStart = new Date(targetDay);
    newStart = setHours(newStart, hours);
    newStart = setMinutes(newStart, minutes);

    // keep the same duration
    const durationMinutes = differenceInMinutes(item.endDate, item.startDate);
    const newEnd = addMinutes(newStart, durationMinutes);

    return { newStart, newEnd };
  }, [days, dayWidth, config.rowHeight]);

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
      const { newStart, newEnd } = calculateNewTimes(dropX, dropY, dragState.item);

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

  return {
    isDragging,
    draggedItem: dragState?.item || null,
    ghostPosition: getGhostPosition(),
    containerRef,
    handleDragStart
  };
}
