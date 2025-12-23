/**
 * Toast notifications for API calls.
 * Uses sonner which is already set up in layout.tsx
 */

import { toast } from 'sonner';
import type { ApiError } from './fetchWithRetry';
import { STATUS_CODE_MESSAGES, ERROR_MESSAGES } from '../constants';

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
  if (error.status && STATUS_CODE_MESSAGES[error.status]) {
    toast.error(STATUS_CODE_MESSAGES[error.status]);
    return;
  }

  // last resort - use error message or generic
  toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR);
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
