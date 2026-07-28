import type { AttachmentDTO } from '@/types';
import { fetchGet, fetchDelete } from '../fetchWithRetry';
import { getSession } from 'next-auth/react';

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/attachments`;

// still accepted so callers don't break, but the server takes the uploader from the token
export async function uploadAttachment(
  file: File,
  projectId?: number,
  taskId?: number,
  _uploadedBy?: string
): Promise<AttachmentDTO> {
  const formData = new FormData();
  formData.append('file', file);

  if (projectId) formData.append('projectId', projectId.toString());
  if (taskId) formData.append('taskId', taskId.toString());

  const session = await getSession();
  const headers: HeadersInit = {};
  if (session?.accessToken) {
    headers['Authorization'] = `Bearer ${session.accessToken}`;
  }

  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || 'Upload failed');
  }

  return response.json();
}

export async function getAttachment(id: number): Promise<AttachmentDTO> {
  return fetchGet<AttachmentDTO>(`${API_BASE_URL}/${id}`);
}

export async function getProjectAttachments(
  projectId: number,
  includeTaskAttachments = true
): Promise<AttachmentDTO[]> {
  return fetchGet<AttachmentDTO[]>(
    `${API_BASE_URL}/project/${projectId}?includeTaskAttachments=${includeTaskAttachments}`
  );
}

export async function getTaskAttachments(taskId: number): Promise<AttachmentDTO[]> {
  return fetchGet<AttachmentDTO[]>(`${API_BASE_URL}/task/${taskId}`);
}

export async function deleteAttachment(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}

export function getDownloadUrl(id: number): string {
  return `${API_BASE_URL}/${id}/download`;
}

// Get a signed S3 link instead of routing the file through our server
export async function fetchAttachmentDownloadUrl(id: number): Promise<string> {
  const res = await fetchGet<{ url: string }>(`${API_BASE_URL}/${id}/download-url`);
  return res.url;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export function getFileIcon(fileType: string | null): string {
  if (!fileType) return 'file';

  if (fileType.startsWith('image/')) return 'image';
  if (fileType === 'application/pdf') return 'file-text';
  if (fileType.includes('word') || fileType.includes('document')) return 'file-text';
  if (fileType.includes('excel') || fileType.includes('spreadsheet')) return 'file-spreadsheet';
  if (fileType.includes('zip') || fileType.includes('rar')) return 'file-archive';
  if (fileType.startsWith('text/')) return 'file-text';

  return 'file';
}
