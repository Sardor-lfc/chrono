import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useNotifications } from '@/app/Notifications/NotificationContext';
import { Comment, CommentSystemProps, ProjectCommentApi } from './comment-types';
import {
  addReplyToComments,
  countComments,
  createMockComments,
  extractMentions,
  mapApiCommentToComment,
  removeCommentById,
} from './comment-helpers';
import {
  fetchComments as apiFetchComments,
  createComment as apiCreateComment,
  deleteComment as apiDeleteComment,
  CommentApiResponse,
} from '@/lib/api/comments/commentsApi';

interface UseCommentSystemResult {
  comments: Comment[];
  loading: boolean;
  error: string | null;
  isSubmitting: boolean;
  totalComments: number;
  replyingTo: string | null;
  setReplyingTo: (commentId: string | null) => void;
  clearError: () => void;
  submitComment: (content: string) => Promise<boolean>;
  refreshComments: () => Promise<void>;
  isProjectContext: boolean;
  deleteComment: (commentId: string) => Promise<boolean>;
}

const useCommentSystem = ({
  projectId,
  taskId,
}: CommentSystemProps): UseCommentSystemResult => {
  const { data: session } = useSession();
  const { fetchNotifications } = useNotifications();
  const userEmail = session?.user?.email || 'anonymous@example.com';
  const userName = session?.user?.name || 'Anonymous User';

  const isProjectContext = taskId === 'project';
  const isTimesheetContext = taskId === 'timesheet';
  const isApiContext = isProjectContext || isTimesheetContext;

  const [comments, setComments] = useState<Comment[]>(() =>
    isApiContext ? [] : createMockComments()
  );
  const [loading, setLoading] = useState<boolean>(isApiContext);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    if (!isApiContext) return;
    if (!projectId) {
      setComments([]);
      setLoading(false);
      setError('ID not specified');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const context = isTimesheetContext ? 'timesheet' : 'project';
      const data = await apiFetchComments(context, projectId);
      const mapped = (data as ProjectCommentApi[]).map(mapApiCommentToComment);
      setComments(mapped);
    } catch (err) {
      setComments([]);
      setError(err instanceof Error ? err.message : 'Unable to fetch comments');
    } finally {
      setLoading(false);
    }
  }, [isApiContext, isTimesheetContext, projectId]);

  useEffect(() => {
    if (isApiContext) {
      fetchComments();
    } else {
      setComments(createMockComments());
      setLoading(false);
      setError(null);
    }
    setReplyingTo(null);
  }, [isApiContext, projectId, fetchComments]);

  const submitComment = useCallback(
    async (content: string) => {
      if (!content.trim() || isSubmitting) return false;

      const mentions = extractMentions(content);

      if (isApiContext) {
        setIsSubmitting(true);
        setError(null);

        const parentIdNumber = replyingTo ? Number(replyingTo) : null;
        const parentIdPayload =
          parentIdNumber !== null && !Number.isNaN(parentIdNumber) ? parentIdNumber : null;

        try {
          const context = isTimesheetContext ? 'timesheet' : 'project';
          await apiCreateComment(context, projectId, {
            content: content.trim(),
            authorName: userEmail,
            authorRole: 'Team Member',
            authorAvatar: '/api/placeholder/32/32',
            mentions,
            parentId: parentIdPayload,
          });

          await fetchComments();
          setReplyingTo(null);

          setTimeout(() => fetchNotifications(), 500);
          return true;
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unable to submit comment');
          return false;
        } finally {
          setIsSubmitting(false);
        }
      }

      const newComment: Comment = {
        id: Date.now().toString(),
        author: {
          name: userName,
          avatar: '/api/placeholder/32/32',
          role: 'Team Member',
        },
        content: content.trim(),
        timestamp: new Date(),
        mentions,
        likes: 0,
        isLiked: false,
        replies: [],
      };

      setComments(prev =>
        replyingTo ? addReplyToComments(prev, replyingTo, newComment) : [newComment, ...prev]
      );
      setReplyingTo(null);
      return true;
    },
    [
      fetchComments,
      fetchNotifications,
      isApiContext,
      isSubmitting,
      isTimesheetContext,
      projectId,
      replyingTo,
      userEmail,
      userName,
    ]
  );

  const clearError = () => setError(null);

  const deleteComment = useCallback(
    async (commentId: string) => {
      if (!commentId) return false;

      if (!isApiContext) {
        setComments(prev => removeCommentById(prev, commentId));
        return true;
      }

      if (!projectId) {
        setError('ID not specified');
        return false;
      }

      const numericId = Number(commentId);
      if (Number.isNaN(numericId)) {
        setError('Invalid comment identifier');
        return false;
      }

      try {
        const context = isTimesheetContext ? 'timesheet' : 'project';
        await apiDeleteComment(context, projectId, numericId);
        setComments(prev => removeCommentById(prev, commentId));
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to delete comment');
        return false;
      }
    },
    [isApiContext, isTimesheetContext, projectId]
  );

  const totalComments = useMemo(() => countComments(comments), [comments]);

  return {
    comments,
    loading,
    error,
    isSubmitting,
    totalComments,
    replyingTo,
    setReplyingTo,
    clearError,
    submitComment,
    refreshComments: fetchComments,
    isProjectContext,
    deleteComment,
  };
};

export default useCommentSystem;
