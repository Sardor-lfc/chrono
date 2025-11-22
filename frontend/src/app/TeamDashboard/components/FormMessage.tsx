import React from 'react'

interface FormMessageProps {
  type: 'success' | 'error'
  text: string
}

// Displays success or error messages in forms
const FormMessage: React.FC<FormMessageProps> = ({ type, text }) => {
  const isSuccess = type === 'success'

  const styles = isSuccess
    ? 'bg-green-50 text-green-700 border-green-200'
    : 'bg-red-50 text-red-700 border-red-200'

  return (
    <div className={`p-3 rounded-md text-sm border ${styles}`}>
      {text}
    </div>
  )
}

export default FormMessage
