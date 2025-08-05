import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, X, AlertCircle } from 'lucide-react'
import { updatePaymentMethod, getCardBrand, type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'

interface UpdatePaymentMethodFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (paymentMethod: PaymentMethodDTO) => void
  paymentMethod: PaymentMethodDTO | null
}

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

const UpdatePaymentMethodForm: React.FC<UpdatePaymentMethodFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  paymentMethod
}) => {
  const [formData, setFormData] = useState<FormData>({
    cardNumber: '',
    cardholderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: ''
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cardBrand, setCardBrand] = useState<string>('')

  // Generate year options (current year + 10 years)
  const currentYear = new Date().getFullYear()
  const yearOptions = Array.from({ length: 11 }, (_, i) => currentYear + i)

  // Generate month options
  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString().padStart(2, '0')
  }))

  // Populate form when paymentMethod changes
  useEffect(() => {
    if (paymentMethod && isOpen) {
      // For security, we only show last 4 digits and let user enter new card number if they want to update it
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

    // Format card number
    if (field === 'cardNumber') {
      // If user is editing the masked card number, clear it and start fresh
      if (formData.cardNumber.includes('*') && value.length > formData.cardNumber.length) {
        processedValue = value.replace(/\*/g, '').replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim()
      } else {
        processedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim()
      }
      
      if (processedValue.length <= 19) { // Max formatted length
        const cleanNumber = processedValue.replace(/\s/g, '')
        if (cleanNumber.length >= 4) {
          setCardBrand(getCardBrand(processedValue))
        }
      }
    }

    // Format cardholder name (capitalize)
    if (field === 'cardholderName') {
      processedValue = value.toUpperCase()
    }

    setFormData(prev => ({ ...prev, [field]: processedValue }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Cardholder name validation
    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = 'Cardholder name is required'
    }

    // Expiry month validation
    if (!formData.expiryMonth) {
      newErrors.expiryMonth = 'Expiry month is required'
    }

    // Expiry year validation
    if (!formData.expiryYear) {
      newErrors.expiryYear = 'Expiry year is required'
    } else {
      // Check if card is expired
      const selectedYear = parseInt(formData.expiryYear)
      const selectedMonth = parseInt(formData.expiryMonth)
      const currentDate = new Date()
      const currentMonth = currentDate.getMonth() + 1
      
      if (selectedYear < currentYear || (selectedYear === currentYear && selectedMonth < currentMonth)) {
        newErrors.expiryYear = 'Card has expired'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!paymentMethod || !validateForm()) {
      return
    }

    setIsSubmitting(true)
    setErrors({})

    try {
      const updateData: Partial<PaymentMethodDTO> = {
        cardholderName: formData.cardholderName.trim(),
        expiryMonth: parseInt(formData.expiryMonth),
        expiryYear: parseInt(formData.expiryYear),
      }

      // Only include card details if user entered a new card number
      if (!formData.cardNumber.includes('*')) {
        const cleanCardNumber = formData.cardNumber.replace(/\s/g, '')
        updateData.lastFour = cleanCardNumber.slice(-4)
        updateData.cardBrand = cardBrand || 'Unknown'
      }

      const updatedPaymentMethod = await updatePaymentMethod(paymentMethod.id, updateData)
      onSuccess(updatedPaymentMethod)
      handleClose()
    } catch (error) {
      console.error('Error updating payment method:', error)
      setErrors({ general: 'Failed to update payment method. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      cardNumber: '',
      cardholderName: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: ''
    })
    setErrors({})
    setCardBrand('')
    setIsSubmitting(false)
    onClose()
  }

  if (!isOpen || !paymentMethod) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Update Payment Method
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* General Error */}
              {errors.general && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm text-red-600">{errors.general}</span>
                </div>
              )}

              {/* Card Number - Read Only Display */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Card Number</label>
                <div className="p-3 bg-gray-50 rounded-lg border">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">{formData.cardNumber}</span>
                    {cardBrand && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {cardBrand}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Contact support to change your card number
                </p>
              </div>

              {/* Cardholder Name */}
              <div className="space-y-2">
                <label htmlFor="cardholderName" className="text-sm font-medium">Cardholder Name</label>
                <input
                  id="cardholderName"
                  type="text"
                  placeholder="JOHN DOE"
                  value={formData.cardholderName}
                  onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                  className={`w-full p-3 border rounded-lg ${errors.cardholderName ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.cardholderName && (
                  <p className="text-sm text-red-600">{errors.cardholderName}</p>
                )}
              </div>

              {/* Expiry Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="expiryMonth" className="text-sm font-medium">Expiry Month</label>
                  <select
                    id="expiryMonth"
                    value={formData.expiryMonth}
                    onChange={(e) => handleInputChange('expiryMonth', e.target.value)}
                    className={`w-full p-3 border rounded-lg ${errors.expiryMonth ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Month</option>
                    {monthOptions.map((month) => (
                      <option key={month.value} value={month.value}>
                        {month.label}
                      </option>
                    ))}
                  </select>
                  {errors.expiryMonth && (
                    <p className="text-sm text-red-600">{errors.expiryMonth}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="expiryYear" className="text-sm font-medium">Expiry Year</label>
                  <select
                    id="expiryYear"
                    value={formData.expiryYear}
                    onChange={(e) => handleInputChange('expiryYear', e.target.value)}
                    className={`w-full p-3 border rounded-lg ${errors.expiryYear ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Year</option>
                    {yearOptions.map((year) => (
                      <option key={year} value={year.toString()}>
                        {year}
                      </option>
                    ))}
                  </select>
                  {errors.expiryYear && (
                    <p className="text-sm text-red-600">{errors.expiryYear}</p>
                  )}
                </div>
              </div>

              {/* CVV Note */}
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700">
                  For security reasons, we don't store CVV numbers. You'll be asked for your CVV when making payments.
                </p>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Updating...' : 'Update Card'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default UpdatePaymentMethodForm