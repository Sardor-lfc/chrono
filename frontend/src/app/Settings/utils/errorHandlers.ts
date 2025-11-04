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

  // Future: Send to error tracking service like Sentry
  // if (process.env.NODE_ENV === 'production') {
  //   Sentry.captureException(error)
  // }
}

/**
 * Creates error handler for async operations
 */
export const createAsyncErrorHandler = (
  setError: (error: string) => void,
  setLoading?: (loading: boolean) => void,
  context?: string
) => {
  return (error: unknown) => {
    const message = getErrorMessage(error)
    setError(message)

    if (setLoading) {
      setLoading(false)
    }

    if (context) {
      logError(context, error)
    }
  }
}
