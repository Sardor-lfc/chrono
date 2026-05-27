import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CreditCard, X, AlertCircle } from 'lucide-react'
import { type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'
import { useAddPaymentForm } from './useAddPaymentForm'

interface AddPaymentMethodFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (paymentMethod: PaymentMethodDTO) => void
}

const AddPaymentMethodForm: React.FC<AddPaymentMethodFormProps> = ({
  isOpen,
  onClose,
  onSuccess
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
  } = useAddPaymentForm(onSuccess, onClose)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Add Payment Method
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

              {/* Card Number */}
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative">
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    className={errors.cardNumber ? 'border-red-500' : ''}
                    maxLength={19}
                  />
                  {cardBrand && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {cardBrand}
                      </span>
                    </div>
                  )}
                </div>
                {errors.cardNumber && (
                  <p className="text-sm text-red-600">{errors.cardNumber}</p>
                )}
              </div>

              {/* Cardholder Name */}
              <div className="space-y-2">
                <Label htmlFor="cardholderName">Cardholder Name</Label>
                <Input
                  id="cardholderName"
                  type="text"
                  placeholder="JOHN DOE"
                  value={formData.cardholderName}
                  onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                  className={errors.cardholderName ? 'border-red-500' : ''}
                />
                {errors.cardholderName && (
                  <p className="text-sm text-red-600">{errors.cardholderName}</p>
                )}
              </div>

              {/* Expiry Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiryMonth">Expiry Month</Label>
                  <Select
                    value={formData.expiryMonth}
                    onValueChange={(value) => handleInputChange('expiryMonth', value)}
                  >
                    <SelectTrigger className={errors.expiryMonth ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Month" />
                    </SelectTrigger>
                    <SelectContent>
                      {monthOptions.map((month) => (
                        <SelectItem key={month.value} value={month.value}>
                          {month.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.expiryMonth && (
                    <p className="text-sm text-red-600">{errors.expiryMonth}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiryYear">Expiry Year</Label>
                  <Select
                    value={formData.expiryYear}
                    onValueChange={(value) => handleInputChange('expiryYear', value)}
                  >
                    <SelectTrigger className={errors.expiryYear ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {yearOptions.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.expiryYear && (
                    <p className="text-sm text-red-600">{errors.expiryYear}</p>
                  )}
                </div>
              </div>

              {/* CVV */}
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  type="text"
                  placeholder="123"
                  value={formData.cvv}
                  onChange={(e) => handleInputChange('cvv', e.target.value)}
                  className={errors.cvv ? 'border-red-500' : ''}
                  maxLength={4}
                />
                {errors.cvv && (
                  <p className="text-sm text-red-600">{errors.cvv}</p>
                )}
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
                  {isSubmitting ? 'Adding...' : 'Add Card'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AddPaymentMethodForm