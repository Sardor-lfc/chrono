import { isSuccessMessage } from '../utils'

interface MessageAlertProps {
  message: string
}

// Shows success or error message after form submission
export function MessageAlert({ message }: MessageAlertProps) {
  if (!message) return null

  const isSuccess = isSuccessMessage(message)
  const styles = isSuccess
    ? 'bg-green-50 text-green-800 border border-green-200'
    : 'bg-red-50 text-red-800 border border-red-200'

  return (
    <div className={`p-4 rounded-lg text-sm ${styles}`}>
      {message}
    </div>
  )
}
