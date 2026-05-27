import { useState } from 'react'
import { createPaymentMethod, getCardBrand, validateCardNumber, type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'

interface FormData {
  cardNumber: string
  cardholderName: string
  expiryMonth: string
  expiryYear: string
  cvv: string
}

interface FormErrors {
  cardNumber?: string
  cardholderName?: string
  expiryMonth?: string
  expiryYear?: string
  cvv?: string
  general?: string
}

const EMPTY_FORM: FormData = {
  cardNumber: '',
  cardholderName: '',
  expiryMonth: '',
  expiryYear: '',
  cvv: ''
}

export function useAddPaymentForm(onSuccess: (paymentMethod: PaymentMethodDTO) => void, onClose: () => void) {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cardBrand, setCardBrand] = useState('')

  const currentYear = new Date().getFullYear()
  const yearOptions = Array.from({ length: 11 }, (_, i) => currentYear + i)
  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString().padStart(2, '0')
  }))

  const handleInputChange = (field: keyof FormData, value: string) => {
    let processedValue = value

    if (field === 'cardNumber') {
      processedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim()
      if (processedValue.length <= 19) {
        setCardBrand(getCardBrand(processedValue))
      }
    }

    if (field === 'cardholderName') {
      processedValue = value.toUpperCase()
    }

    if (field === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4)
    }

    setFormData(prev => ({ ...prev, [field]: processedValue }))

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    const cleanCardNumber = formData.cardNumber.replace(/\s/g, '')
    if (!cleanCardNumber) {
      newErrors.cardNumber = 'Card number is required'
    } else if (!validateCardNumber(cleanCardNumber)) {
      newErrors.cardNumber = 'Invalid card number'
    }

    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = 'Cardholder name is required'
    }

    if (!formData.expiryMonth) {
      newErrors.expiryMonth = 'Expiry month is required'
    }

    if (!formData.expiryYear) {
      newErrors.expiryYear = 'Expiry year is required'
    } else {
      const selectedYear = parseInt(formData.expiryYear)
      const selectedMonth = parseInt(formData.expiryMonth)
      const currentMonth = new Date().getMonth() + 1
      if (selectedYear < currentYear || (selectedYear === currentYear && selectedMonth < currentMonth)) {
        newErrors.expiryYear = 'Card has expired'
      }
    }

    if (!formData.cvv) {
      newErrors.cvv = 'CVV is required'
    } else if (formData.cvv.length < 3) {
      newErrors.cvv = 'CVV must be at least 3 digits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleClose = () => {
    setFormData(EMPTY_FORM)
    setErrors({})
    setCardBrand('')
    setIsSubmitting(false)
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setErrors({})

    try {
      const cleanCardNumber = formData.cardNumber.replace(/\s/g, '')
      const paymentMethodData: Omit<PaymentMethodDTO, 'id' | 'createdAt' | 'updatedAt'> = {
        cardType: 'card',
        cardBrand: cardBrand || 'Unknown',
        lastFour: cleanCardNumber.slice(-4),
        expiryMonth: parseInt(formData.expiryMonth),
        expiryYear: parseInt(formData.expiryYear),
        cardholderName: formData.cardholderName.trim(),
        userId: 'user1'
      }

      const newPaymentMethod = await createPaymentMethod(paymentMethodData)
      onSuccess(newPaymentMethod)
      handleClose()
    } catch (err) {
      console.error('Error creating payment method:', err)
      setErrors({ general: 'Failed to add payment method. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return { formData, errors, isSubmitting, cardBrand, yearOptions, monthOptions, handleInputChange, handleSubmit, handleClose }
}
