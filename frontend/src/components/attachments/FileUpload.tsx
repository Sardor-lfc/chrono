'use client';

import { useRef, useState, useCallback } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { uploadAttachment, formatFileSize } from '@/lib/api';
import type { AttachmentDTO } from '@/types';

interface FileUploadProps {
  projectId?: number;
  taskId?: number;
  uploadedBy?: string;
  onUploadComplete?: (attachment: AttachmentDTO) => void;
  onError?: (error: string) => void;
  accept?: string;
  maxSize?: number;
  className?: string;
}

const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain', 'text/csv',
  'application/zip', 'application/x-rar-compressed'
];

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB

export function FileUpload({
  projectId,
  taskId,
  uploadedBy = 'User',
  onUploadComplete,
  onError,
  accept,
  maxSize = DEFAULT_MAX_SIZE,
  className
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const validateFile = useCallback((file: File): string | null => {
    if (file.size > maxSize) {
      return `File too large. Maximum size is ${formatFileSize(maxSize)}`;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'File type not allowed. Supported: images, PDF, Word, Excel, text, CSV, ZIP';
    }
    return null;
  }, [maxSize]);

  const handleFile = useCallback(async (file: File) => {
    const error = validateFile(file);
    if (error) {
      onError?.(error);
      return;
    }

    setSelectedFile(file);
    setUploading(true);

    try {
      const attachment = await uploadAttachment(file, projectId, taskId, uploadedBy);
      onUploadComplete?.(attachment);
      setSelectedFile(null);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }, [projectId, taskId, uploadedBy, onUploadComplete, onError, validateFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    if (inputRef.current) inputRef.current.value = '';
  }, [handleFile]);

  const handleClick = () => inputRef.current?.click();

  const clearSelection = () => setSelectedFile(null);

  return (
    <div className={cn('w-full', className)}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="hidden"
      />

      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors',
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-muted-foreground/25 hover:border-primary/50',
          uploading && 'pointer-events-none opacity-60'
        )}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              Uploading {selectedFile?.name}...
            </p>
          </div>
        ) : selectedFile ? (
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm">{selectedFile.name}</span>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6"
              onClick={(e) => {
                e.stopPropagation();
                clearSelection();
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Drop file here or click to upload
            </p>
            <p className="text-xs text-muted-foreground">
              Max {formatFileSize(maxSize)} - Images, PDF, Word, Excel, Text, ZIP
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
