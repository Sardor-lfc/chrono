/**
 * Fetch wrapper with automatic retry logic for failed API calls.
 */

export interface RetryConfig {
  maxRetries?: number;      // How many times to retry (default: 3)
  baseDelay?: number;       // Starting delay in ms (default: 1000)
  maxDelay?: number;        // Max delay cap in ms (default: 10000)
}

export interface ApiError extends Error {
  status?: number;
  statusText?: string;
  data?: {
    message?: string;
    error?: string;
    fieldErrors?: Array<{ field: string; message: string }>;
  };
}

const DEFAULT_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 10000,
};

// Status codes that we should retry
const RETRYABLE_STATUS_CODES = [408, 429, 500, 502, 503, 504];

// Check if error is worth retrying
function shouldRetry(error: unknown, response?: Response): boolean {
  // Network error (no response) - retry
  if (!response && error instanceof Error) {
    return true;
  }

  // Server errors (5xx) and rate limiting (429) - retry
  if (response && RETRYABLE_STATUS_CODES.includes(response.status)) {
    return true;
  }

  // Client errors (4xx except 408, 429) - don't retry
  return false;
}

// Calculate delay with exponential backoff + jitter
function getRetryDelay(attempt: number, config: Required<RetryConfig>): number {
  // Exponential backoff: 1s, 2s, 4s, 8s...
  const exponentialDelay = config.baseDelay * Math.pow(2, attempt);

  // Add random jitter (0-500ms) to prevent thundering herd
  const jitter = Math.random() * 500;

  // Cap at maxDelay
  return Math.min(exponentialDelay + jitter, config.maxDelay);
}

// Sleep helper
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Parse error response from backend
async function parseErrorResponse(response: Response): Promise<ApiError> {
  const error = new Error() as ApiError;
  error.status = response.status;
  error.statusText = response.statusText;

  try {
    const data = await response.json();
    error.data = data;
    // Use backend's error message if available
    error.message = data.message || data.error || `HTTP ${response.status}: ${response.statusText}`;
  } catch {
    error.message = `HTTP ${response.status}: ${response.statusText}`;
  }

  return error;
}

/**
 * Fetch with automatic retry for failed requests.
 *
 * Usage:
 * const data = await fetchWithRetry('/api/projects');
 * const data = await fetchWithRetry('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
 * const data = await fetchWithRetry('/api/projects', {}, { maxRetries: 5 });
 */
export async function fetchWithRetry<T = unknown>(
  url: string,
  options: RequestInit = {},
  retryConfig: RetryConfig = {}
): Promise<T> {
  const config = { ...DEFAULT_CONFIG, ...retryConfig };

  // Default headers
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...options.headers,
  };

  let lastError: ApiError | null = null;

  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    try {
      const response = await fetch(url, { ...options, headers });

      // Success
      if (response.ok) {
        // Handle empty responses (like DELETE)
        const text = await response.text();
        if (!text) return {} as T;
        return JSON.parse(text) as T;
      }

      // Parse error response
      lastError = await parseErrorResponse(response);

      // Check if we should retry this error
      if (!shouldRetry(lastError, response)) {
        throw lastError;
      }

      // Last attempt - don't retry
      if (attempt === config.maxRetries) {
        throw lastError;
      }

      // Wait before retry
      const delay = getRetryDelay(attempt, config);
      console.warn(`[fetchWithRetry] Attempt ${attempt + 1} failed for ${url}. Retrying in ${Math.round(delay)}ms...`);
      await sleep(delay);

    } catch (error) {
      // Network error (fetch itself failed)
      if (error instanceof TypeError && error.message.includes('fetch')) {
        lastError = error as ApiError;
        lastError.message = 'Network error. Please check your internet connection.';

        if (attempt < config.maxRetries) {
          const delay = getRetryDelay(attempt, config);
          console.warn(`[fetchWithRetry] Network error for ${url}. Retrying in ${Math.round(delay)}ms...`);
          await sleep(delay);
          continue;
        }
      }

      // Re-throw if it's already our ApiError or last attempt
      throw error;
    }
  }

  // Should never reach here, but just in case
  throw lastError || new Error('Request failed after retries');
}

/**
 * Shorthand for GET requests
 */
export async function fetchGet<T = unknown>(
  url: string,
  retryConfig?: RetryConfig
): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'GET' }, retryConfig);
}

/**
 * Shorthand for POST requests
 */
export async function fetchPost<T = unknown>(
  url: string,
  body: unknown,
  retryConfig?: RetryConfig
): Promise<T> {
  return fetchWithRetry<T>(
    url,
    { method: 'POST', body: JSON.stringify(body) },
    retryConfig
  );
}

/**
 * Shorthand for PUT requests
 */
export async function fetchPut<T = unknown>(
  url: string,
  body: unknown,
  retryConfig?: RetryConfig
): Promise<T> {
  return fetchWithRetry<T>(
    url,
    { method: 'PUT', body: JSON.stringify(body) },
    retryConfig
  );
}

/**
 * Shorthand for DELETE requests
 */
export async function fetchDelete<T = unknown>(
  url: string,
  retryConfig?: RetryConfig
): Promise<T> {
  return fetchWithRetry<T>(url, { method: 'DELETE' }, retryConfig);
}

export default fetchWithRetry;
