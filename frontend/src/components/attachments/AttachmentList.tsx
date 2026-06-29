'use client';

import { useState } from 'react';
import {
  File, FileText, Image, FileSpreadsheet, FileArchive,
  Download, Trash2, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { deleteAttachment, formatFileSize, fetchAttachmentDownloadUrl } from '@/lib/api';
import type { AttachmentDTO } from '@/types';

interface AttachmentListProps {
  attachments: AttachmentDTO[];
  onDelete?: (id: number) => void;
  onRefresh?: () => void;
  showDelete?: boolean;
  className?: string;
}

function getIconForType(fileType: string | null) {
  if (!fileType) return File;
  if (fileType.startsWith('image/')) return Image;
  if (fileType === 'application/pdf') return FileText;
  if (fileType.includes('word') || fileType.includes('document')) return FileText;
  if (fileType.includes('excel') || fileType.includes('spreadsheet')) return FileSpreadsheet;
  if (fileType.includes('zip') || fileType.includes('rar')) return FileArchive;
  if (fileType.startsWith('text/')) return FileText;
  return File;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

export function AttachmentList({
  attachments,
  onDelete,
  onRefresh,
  showDelete = true,
  className
}: AttachmentListProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteAttachment(id);
      onDelete?.(id);
      onRefresh?.();
    } catch (err) {
      console.error('Failed to delete attachment:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = async (attachment: AttachmentDTO) => {
    try {
      const url = await fetchAttachmentDownloadUrl(attachment.id);
      window.open(url, '_blank', 'noopener');
    } catch (err) {
      console.error('Failed to get download link:', err);
    }
  };

  if (attachments.length === 0) {
    return (
      <div className={cn('text-center py-8 text-muted-foreground', className)}>
        <File className="h-12 w-12 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No attachments yet</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {attachments.map((attachment) => {
        const Icon = getIconForType(attachment.fileType);
        const isDeleting = deletingId === attachment.id;

        return (
          <div
            key={attachment.id}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg border bg-card',
              'hover:bg-accent/50 transition-colors',
              isDeleting && 'opacity-50'
            )}
          >
            <div
              className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
              onClick={() => handleDownload(attachment)}
              title="Click to open"
            >
              <div className="flex-shrink-0">
                <Icon className="h-8 w-8 text-muted-foreground" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate hover:underline">
                  {attachment.originalFilename}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(attachment.fileSize)} • {formatDate(attachment.uploadedAt)}
                  {attachment.uploadedBy && ` • ${attachment.uploadedBy}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={() => handleDownload(attachment)}
                title="Download"
              >
                <Download className="h-4 w-4" />
              </Button>

              {showDelete && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(attachment.id)}
                  disabled={isDeleting}
                  title="Delete"
                >
                  {isDeleting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
