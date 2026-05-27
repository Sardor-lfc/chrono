import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, X, AlertCircle } from 'lucide-react'
import { type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'
import { useUpdatePaymentForm } from './useUpdatePaymentForm'

interface UpdatePaymentMethodFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (paymentMethod: PaymentMethodDTO) => void
  paymentMethod: PaymentMethodDTO | null
}

const UpdatePaymentMethodForm: React.FC<UpdatePaymentMethodFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  paymentMethod
}) => {
  const {
    formData,
    errors,
    isSubmitting,
    cardBrand,
    yearOptions,
    monthOptions,
    handleInputChange,
    handleSubmit,
    handleClose
  } = useUpdatePaymentForm(paymentMethod, isOpen, onSuccess, onClose)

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