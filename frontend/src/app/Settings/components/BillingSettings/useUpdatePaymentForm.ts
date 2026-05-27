import { useState, useEffect } from 'react'
import { updatePaymentMethod, getCardBrand, type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'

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

export function useUpdatePaymentForm(
  paymentMethod: PaymentMethodDTO | null,
  isOpen: boolean,
  onSuccess: (paymentMethod: PaymentMethodDTO) => void,
  onClose: () => void
) {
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

  // we only show the last four digits; the user can type a fresh number to replace it
  useEffect(() => {
    if (paymentMethod && isOpen) {
      setFormData({
        cardNumber: `**** **** **** ${paymentMethod.lastFour}`,
        cardholderName: paymentMethod.cardholderName || '',
        expiryMonth: paymentMethod.expiryMonth?.toString() || '',
        expiryYear: paymentMethod.expiryYear?.toString() || '',
        cvv: ''
      })
      setCardBrand(paymentMethod.cardBrand || '')
    }
  }, [paymentMethod, isOpen])

  const handleInputChange = (field: keyof FormData, value: string) => {
    let processedValue = value

    if (field === 'cardNumber') {
      // when the user edits the masked value, strip the asterisks and start fresh
      if (formData.cardNumber.includes('*') && value.length > formData.cardNumber.length) {
        processedValue = value.replace(/\*/g, '').replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim()
      } else {
        processedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim()
      }

      if (processedValue.length <= 19 && processedValue.replace(/\s/g, '').length >= 4) {
        setCardBrand(getCardBrand(processedValue))
      }
    }

    if (field === 'cardholderName') {
      processedValue = value.toUpperCase()
    }

    setFormData(prev => ({ ...prev, [field]: processedValue }))

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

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
    if (!paymentMethod || !validateForm()) return

    setIsSubmitting(true)
    setErrors({})

    try {
      const updateData: Partial<PaymentMethodDTO> = {
        cardholderName: formData.cardholderName.trim(),
        expiryMonth: parseInt(formData.expiryMonth),
        expiryYear: parseInt(formData.expiryYear),
      }

      // only send card details if the user actually typed a new number
      if (!formData.cardNumber.includes('*')) {
        const cleanCardNumber = formData.cardNumber.replace(/\s/g, '')
        updateData.lastFour = cleanCardNumber.slice(-4)
        updateData.cardBrand = cardBrand || 'Unknown'
      }

      const updatedPaymentMethod = await updatePaymentMethod(paymentMethod.id, updateData)
      onSuccess(updatedPaymentMethod)
      handleClose()
    } catch (err) {
      console.error('Error updating payment method:', err)
      setErrors({ general: 'Failed to update payment method. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return { formData, errors, isSubmitting, cardBrand, yearOptions, monthOptions, handleInputChange, handleSubmit, handleClose }
}
