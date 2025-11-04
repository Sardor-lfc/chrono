/**
 * Extracts user-friendly message from any error type
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return 'An unexpected error occurred'
}

/**
 * Logs errors to console for debugging
 */
export const logError = (context: string, error: unknown): void => {
  console.error(`[${context}]`, error)
}
