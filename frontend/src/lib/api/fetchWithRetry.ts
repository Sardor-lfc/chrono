import { showApiError } from './apiToast';
import { RETRY_TIMING } from '../constants';
import { getAccessToken, invalidateToken, authHeaders } from './tokenCache';
import {
  ApiError,
  parseErrorResponse,
  parseSuccessResponse,
} from './httpErrors';

export type { ApiError, ApiErrorData, FieldError } from './httpErrors';

export interface RetryConfig {
  maxRetries?: number;
  baseDelay?: number;
  maxDelay?: number;
  showToast?: boolean;
  toastMessage?: string;
}

type ResolvedConfig = Required<RetryConfig>;

const DEFAULT_CONFIG: ResolvedConfig = {
  maxRetries: RETRY_TIMING.MAX_RETRIES,
  baseDelay: RETRY_TIMING.BASE_DELAY,
  maxDelay: RETRY_TIMING.MAX_DELAY,
  showToast: true,
  toastMessage: '',
};

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
};

// these status codes are temporary issues, worth retrying
const RETRYABLE_STATUS_CODES = new Set([
  408, // Request Timeout
  429, // Too Many Requests
  500, // Internal Server Error
  502, // Bad Gateway
  503, // Service Unavailable
  504, // Gateway Timeout
]);

const JITTER_MAX_MS = RETRY_TIMING.JITTER_MAX;

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function isNetworkError(error: unknown): boolean {
  return error instanceof TypeError && error.message.includes('fetch');
}

function isRetryableResponse(response: Response): boolean {
  return RETRYABLE_STATUS_CODES.has(response.status);
}

function shouldRetryError(error: unknown, response?: Response): boolean {
  if (!response && error instanceof Error) {
    return true;
  }
  if (response) {
    return isRetryableResponse(response);
  }
  return false;
}

function calculateDelay(attempt: number, config: ResolvedConfig): number {
  const exponential = config.baseDelay * Math.pow(2, attempt);
  // jitter so a wave of failed clients doesnt all retry in lockstep
  const jitter = Math.random() * JITTER_MAX_MS;
  return Math.min(exponential + jitter, config.maxDelay);
}

function logRetry(url: string, attempt: number, delayMs: number, reason: string): void {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      `[API] ${reason} for ${url}. Attempt ${attempt + 1} failed. Retrying in ${Math.round(delayMs)}ms...`
    );
  }
}

function notifyError(error: ApiError, config: ResolvedConfig): void {
  if (config.showToast) {
    showApiError(error, config.toastMessage || undefined);
  }
}

function throwWithNotification(error: ApiError, config: ResolvedConfig): never {
  notifyError(error, config);
  throw error;
}

async function executeWithRetry<T>(
  url: string,
  options: RequestInit,
  config: ResolvedConfig
): Promise<T> {
  let lastError: ApiError | null = null;

  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    try {
      const result = await attemptFetch<T>(url, options, attempt, config);
      return result;
    } catch (error) {
      lastError = error as ApiError;

      if (attempt === config.maxRetries) {
        break;
      }

      const shouldRetry = await handleRetryableError(error, url, attempt, config);
      if (!shouldRetry) {
        throw error;
      }
    }
  }

  if (lastError) {
    throwWithNotification(lastError, config);
  }
  throw new Error('Request failed after retries');
}

async function attemptFetch<T>(
  url: string,
  options: RequestInit,
  attempt: number,
  config: ResolvedConfig
): Promise<T> {
  const response = await fetch(url, options);

  if (response.ok) {
    return parseSuccessResponse<T>(response);
  }

  const error = await parseErrorResponse(response);

  if (!shouldRetryError(error, response)) {
    throwWithNotification(error, config);
  }

  if (attempt === config.maxRetries) {
    throwWithNotification(error, config);
  }

  const delay = calculateDelay(attempt, config);
  logRetry(url, attempt, delay, 'Request failed');
  await sleep(delay);

  throw error;
}

async function handleRetryableError(
  error: unknown,
  url: string,
  attempt: number,
  config: ResolvedConfig
): Promise<boolean> {
  if (isNetworkError(error)) {
    const delay = calculateDelay(attempt, config);
    logRetry(url, attempt, delay, 'Network error');
    await sleep(delay);
    return true;
  }

  // if it has a status, it was already handled in attemptFetch
  if ((error as ApiError).status !== undefined) {
    return true;
  }

  if (error instanceof Error) {
    notifyError(error as ApiError, config);
  }
  return false;
}

export async function fetchWithRetry<T = unknown>(
  url: string,
  options: RequestInit = {},
  retryConfig: RetryConfig = {}
): Promise<T> {
  const config: ResolvedConfig = { ...DEFAULT_CONFIG, ...retryConfig };

  const requestOptions: RequestInit = {
    ...options,
    headers: {
      ...DEFAULT_HEADERS,
      ...(await authHeaders()),
      ...options.headers,
    },
  };

  try {
    return await executeWithRetry<T>(url, requestOptions, config);
  } catch (err) {
    // if we hit 401, drop the cached token so the next call refetches the session
    if ((err as ApiError)?.status === 401) {
      invalidateToken();
    }
    throw err;
  }
}

export function fetchGet<T = unknown>(url: string, config?: RetryConfig): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'GET' }, config);
}

export function fetchPost<T = unknown>(url: string, body: unknown, config?: RetryConfig): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'POST', body: JSON.stringify(body) }, config);
}

export function fetchPut<T = unknown>(url: string, body: unknown, config?: RetryConfig): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'PUT', body: JSON.stringify(body) }, config);
}

export function fetchPatch<T = unknown>(url: string, body: unknown, config?: RetryConfig): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'PATCH', body: JSON.stringify(body) }, config);
}

export function fetchDelete<T = unknown>(url: string, config?: RetryConfig): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'DELETE' }, config);
}

// for callers that need the raw Response, so no json parsng and no retries
export async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(await authHeaders()),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    invalidateToken();
  }

  return response;
}

export default fetchWithRetry;
