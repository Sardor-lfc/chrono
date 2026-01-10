export interface AttachmentDTO {
  id: number;
  filename: string;
  originalFilename: string;
  fileType: string | null;
  fileSize: number;
  projectId: number | null;
  taskId: number | null;
  uploadedBy: string | null;
  uploadedAt: string;
  downloadUrl: string;
}

export interface UploadAttachmentRequest {
  file: File;
  projectId?: number;
  taskId?: number;
  uploadedBy?: string;
}
