import { ERROR_MESSAGES } from '../constants';

export interface ApiError extends Error {
  status?: number;
  statusText?: string;
  data?: ApiErrorData;
}

export interface ApiErrorData {
  message?: string;
  error?: string;
  fieldErrors?: FieldError[];
}

export interface FieldError {
  field: string;
  message: string;
}

export function createApiError(message: string, status?: number, statusText?: string): ApiError {
  const error = new Error(message) as ApiError;
  error.status = status;
  error.statusText = statusText;
  return error;
}

export async function parseErrorResponse(response: Response): Promise<ApiError> {
  const error = createApiError('', response.status, response.statusText);

  try {
    const data = await response.json();
    error.data = data;
    error.message = data.message || data.error || `HTTP ${response.status}: ${response.statusText}`;
  } catch {
    error.message = `HTTP ${response.status}: ${response.statusText}`;
  }

  return error;
}

export function createNetworkError(): ApiError {
  return createApiError(ERROR_MESSAGES.NETWORK_CHECK);
}

export async function parseSuccessResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  // empty body is common for DELETE
  if (!text) {
    return {} as T;
  }
  return JSON.parse(text) as T;
}
