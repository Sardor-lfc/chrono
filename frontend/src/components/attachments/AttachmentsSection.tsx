'use client';

import { useState, useEffect, useCallback } from 'react';
import { Paperclip, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from './FileUpload';
import { AttachmentList } from './AttachmentList';
import { getProjectAttachments, getTaskAttachments } from '@/lib/api';
import { cn } from '@/lib/utils';
import type { AttachmentDTO } from '@/types';

interface AttachmentsSectionProps {
  projectId?: number;
  taskId?: number;
  uploadedBy?: string;
  title?: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

export function AttachmentsSection({
  projectId,
  taskId,
  uploadedBy = 'User',
  title = 'Attachments',
  collapsible = true,
  defaultExpanded = true,
  className
}: AttachmentsSectionProps) {
  const [attachments, setAttachments] = useState<AttachmentDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(defaultExpanded);

  const fetchAttachments = useCallback(async () => {
    setLoading(true);
    try {
      let data: AttachmentDTO[] = [];
      if (taskId) {
        data = await getTaskAttachments(taskId);
      } else if (projectId) {
        data = await getProjectAttachments(projectId, false);
      }
      setAttachments(data);
    } catch (err) {
      console.error('Failed to fetch attachments:', err);
    } finally {
      setLoading(false);
    }
  }, [projectId, taskId]);

  useEffect(() => {
    fetchAttachments();
  }, [fetchAttachments]);

  const handleUploadComplete = (attachment: AttachmentDTO) => {
    setAttachments((prev) => [attachment, ...prev]);
  };

  const handleDelete = (id: number) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className={cn('rounded-lg border bg-card', className)}>
      <div
        className={cn(
          'flex items-center justify-between p-4',
          collapsible && 'cursor-pointer hover:bg-accent/50'
        )}
        onClick={collapsible ? () => setExpanded(!expanded) : undefined}
      >
        <div className="flex items-center gap-2">
          <Paperclip className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-medium">{title}</h3>
          {attachments.length > 0 && (
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {attachments.length}
            </span>
          )}
        </div>

        {collapsible && (
          <Button variant="ghost" size="icon" className="h-8 w-8">
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {expanded && (
        <div className="px-4 pb-4 space-y-4">
          <FileUpload
            projectId={projectId}
            taskId={taskId}
            uploadedBy={uploadedBy}
            onUploadComplete={handleUploadComplete}
            onError={(err) => console.error(err)}
          />

          {loading ? (
            <div className="text-center py-4 text-muted-foreground text-sm">
              Loading attachments...
            </div>
          ) : (
            <AttachmentList
              attachments={attachments}
              onDelete={handleDelete}
              onRefresh={fetchAttachments}
            />
          )}
        </div>
      )}
    </div>
  );
}
