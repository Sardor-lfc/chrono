/**
 * Toast notifications for API calls.
 * Uses sonner which is already set up in layout.tsx
 */

import { toast } from 'sonner';
import type { ApiError } from './fetchWithRetry';

// maps HTTP status codes to user-friendly messages
const STATUS_MESSAGES: Record<number, string> = {
  400: 'Invalid request',
  401: 'Please log in to continue',
  403: 'You don\'t have permission to do this',
  404: 'Not found',
  409: 'This already exists',
  422: 'Invalid data',
  429: 'Too many requests, slow down',
  500: 'Server error',
  502: 'Server is down',
  503: 'Service unavailable',
  504: 'Server timeout',
};

/**
 * Shows an error toast for API failures.
 * Extracts the best error message from the response.
 */
export function showApiError(error: ApiError, customMessage?: string): void {
  // use custom message if provided
  if (customMessage) {
    toast.error(customMessage);
    return;
  }

  // get message from backend response first (most specific)
  const backendMessage = error.data?.message;
  if (backendMessage) {
    toast.error(backendMessage);
    return;
  }

  // check for validation errors
  const fieldErrors = error.data?.fieldErrors;
  if (fieldErrors && fieldErrors.length > 0) {
    // show first field error
    const firstError = fieldErrors[0];
    toast.error(`${firstError.field}: ${firstError.message}`);
    return;
  }

  // fallback to status code message
  if (error.status && STATUS_MESSAGES[error.status]) {
    toast.error(STATUS_MESSAGES[error.status]);
    return;
  }

  // last resort - use error message or generic
  toast.error(error.message || 'Something went wrong');
}

/**
 * Shows a success toast for API operations.
 */
export function showApiSuccess(message: string): void {
  toast.success(message);
}

/**
 * Shows a loading toast that can be updated later.
 * Returns a function to dismiss/update the toast.
 */
export function showApiLoading(message: string): string | number {
  return toast.loading(message);
}

/**
 * Dismiss a specific toast by ID
 */
export function dismissToast(toastId: string | number): void {
  toast.dismiss(toastId);
}
