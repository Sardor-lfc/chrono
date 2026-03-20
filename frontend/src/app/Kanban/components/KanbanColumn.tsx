'use client';

import React, { useState } from 'react';
import KanbanCard from './KanbanCard';
import type { KanbanColumnProps } from '../types';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

export default function KanbanColumn({
  column,
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onDragStart,
  onDragEnd,
  onDrop,
  dragState,
}: KanbanColumnProps) {
  const { t } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);
  const isDropTarget = dragState.taskId !== null && dragState.sourceColumn !== column.id;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (isDropTarget) setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (isDropTarget) onDrop(column.id);
  };

  const handleCardDragStart = (e: React.DragEvent, taskId: number) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId.toString());
    onDragStart(taskId, column.id);
  };

  return (
    <div
      className={`
        flex flex-col w-64 sm:w-72 min-w-[256px] sm:min-w-[288px] rounded-lg transition-all duration-200
        ${isDragOver ? 'ring-2 ring-offset-2' : ''}
      `}
      style={{
        backgroundColor: column.bgColor,
        borderColor: column.borderColor,
        ...(isDragOver && { ringColor: column.color }),
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* header */}
      <div
        className="flex items-center justify-between px-3 py-2 rounded-t-lg"
        style={{ borderBottom: `2px solid ${column.borderColor}` }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: column.color }}
          />
          <h3 className="font-semibold text-sm" style={{ color: column.color }}>
            {column.title}
          </h3>
          <span
            className="text-xs px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: column.borderColor, color: column.color }}
          >
            {tasks.length}
          </span>
        </div>
      </div>

      {/* cards */}
      <div className={`flex-1 p-1.5 sm:p-2 space-y-2 overflow-y-auto max-h-[calc(100vh-200px)] sm:max-h-[calc(100vh-240px)] ${isDragOver ? 'bg-opacity-80' : ''}`}>
        {tasks.length === 0 ? (
          <div
            className={`text-center py-8 text-sm border-2 border-dashed rounded-lg ${isDragOver ? 'border-solid' : ''}`}
            style={{ color: column.borderColor, borderColor: isDragOver ? column.color : column.borderColor }}
          >
            {isDragOver ? t.kanban.column.dropHere : t.kanban.column.noTasks}
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => handleCardDragStart(e, task.id)}
              onDragEnd={onDragEnd}
              className="group"
            >
              <KanbanCard
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
                isDragging={dragState.taskId === task.id}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
