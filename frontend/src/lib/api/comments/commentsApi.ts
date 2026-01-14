import { fetchGet, fetchPost, fetchDelete } from '../fetchWithRetry';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface CommentPayload {
  content: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  mentions: string[];
  parentId: number | null;
}

export interface CommentApiResponse {
  id: number;
  content: string;
  authorName: string;
  authorRole?: string;
  authorAvatar?: string;
  mentions?: string[];
  likes?: number;
  liked?: boolean;
  createdAt?: string;
  replies?: CommentApiResponse[];
}

type CommentContext = 'project' | 'timesheet';

function buildEndpoint(context: CommentContext, entityId: string, commentId?: number): string {
  const base = context === 'timesheet'
    ? `${API_BASE}/api/timesheets/${encodeURIComponent(entityId)}/comments`
    : `${API_BASE}/api/projects/${encodeURIComponent(entityId)}/comments`;

  return commentId !== undefined ? `${base}/${commentId}` : base;
}

export async function fetchComments(
  context: CommentContext,
  entityId: string
): Promise<CommentApiResponse[]> {
  return fetchGet<CommentApiResponse[]>(buildEndpoint(context, entityId));
}

export async function createComment(
  context: CommentContext,
  entityId: string,
  payload: CommentPayload
): Promise<CommentApiResponse> {
  return fetchPost<CommentApiResponse>(buildEndpoint(context, entityId), payload);
}

export async function deleteComment(
  context: CommentContext,
  entityId: string,
  commentId: number
): Promise<void> {
  await fetchDelete<void>(buildEndpoint(context, entityId, commentId));
}
