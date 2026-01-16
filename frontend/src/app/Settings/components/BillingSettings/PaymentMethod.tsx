import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Plus, Trash2, AlertCircle, Edit } from 'lucide-react'
import { BillingInfo } from '../../types'
import AddPaymentMethodForm from './AddPaymentMethodForm'
import UpdatePaymentMethodForm from './UpdatePaymentMethodForm'
import { fetchPaymentMethods, deletePaymentMethod, type PaymentMethodDTO } from '@/lib/api/payment/paymentApi'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

export interface PaymentMethodProps {
  billingInfo: BillingInfo
  themeColors?: ThemeColors
}

 
const PaymentMethod: React.FC<PaymentMethodProps> = ({
  billingInfo
}) => {
  const { t } = useTranslation()
  const [showRemoveDialog, setShowRemoveDialog] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showUpdateForm, setShowUpdateForm] = useState(false)
  const [cardToRemove, setCardToRemove] = useState<PaymentMethodDTO | null>(null)
  const [cardToUpdate, setCardToUpdate] = useState<PaymentMethodDTO | null>(null)
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  // Fetch payment methods from API
  useEffect(() => {
    loadPaymentMethods()
  }, [])

  const loadPaymentMethods = async () => {
    try {
      setIsLoading(true)
      const methods = await fetchPaymentMethods('user1')
      setPaymentMethods(methods)
    } catch (error) {
      console.error('Error loading payment methods:', error)
      // Set empty array if API fails
      setPaymentMethods([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddCard = () => {
    setShowAddForm(true)
  }

  const handleRemoveCard = (paymentMethod: PaymentMethodDTO) => {
    setCardToRemove(paymentMethod)
    setShowRemoveDialog(true)
  }

  const confirmRemoveCard = async () => {
    if (!cardToRemove || !cardToRemove.id) return

    setIsDeleting(true)
    setDeleteError(null)

    try {
      await deletePaymentMethod(cardToRemove.id)
      await loadPaymentMethods() // Refresh the list
      setShowRemoveDialog(false)
      setCardToRemove(null)
    } catch (error) {
      console.error('Error removing payment method:', error)
      setDeleteError('Failed to remove payment method. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  const cancelRemoveCard = () => {
    setShowRemoveDialog(false)
    setCardToRemove(null)
    setDeleteError(null)
  }

  const handleUpdateCard = (paymentMethod: PaymentMethodDTO) => {
    setCardToUpdate(paymentMethod)
    setShowUpdateForm(true)
  }

  const handleAddSuccess = async (newPaymentMethod: PaymentMethodDTO) => {
    await loadPaymentMethods() // Refresh the list
    setShowAddForm(false)
  }

  const handleUpdateSuccess = async (updatedPaymentMethod: PaymentMethodDTO) => {
    await loadPaymentMethods() // Refresh the list
    setShowUpdateForm(false)
    setCardToUpdate(null)
  }

  const formatExpiryDate = (month?: number, year?: number): string => {
    if (!month || !year) return 'N/A'
    return `${month.toString().padStart(2, '0')}/${year.toString().slice(-2)}`
  }
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            {t.settings.billing.paymentMethod}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={handleAddCard}>
            <Plus className="h-4 w-4 mr-2" />
            {t.settings.billing.addCard}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center p-6">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">{t.settings.billing.loadingPayment}</span>
          </div>
        ) : paymentMethods.length > 0 ? (
          <div className="space-y-3">
            {paymentMethods.map((method, index) => (
              <div key={method.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg">
                    <CreditCard className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {method.cardBrand} •••• {method.lastFour}
                      </p>
                      {method.isPrimary && (
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                          {t.settings.billing.primary}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      {t.settings.billing.expires} {formatExpiryDate(method.expiryMonth, method.expiryYear)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {method.cardholderName}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleUpdateCard(method)}>
                    <Edit className="h-4 w-4 mr-1" />
                    {t.settings.billing.update}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleRemoveCard(method)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    {t.settings.billing.remove}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-6">
            <p className="text-gray-600 mb-4">{t.settings.billing.noPaymentMethod}</p>
            <Button onClick={handleAddCard}>{t.settings.billing.addPaymentMethod}</Button>
          </div>
        )}
      </CardContent>

      {/* Add Payment Method Form */}
      <AddPaymentMethodForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSuccess={handleAddSuccess}
      />

      {/* Update Payment Method Form */}
      <UpdatePaymentMethodForm
        isOpen={showUpdateForm}
        onClose={() => {
          setShowUpdateForm(false)
          setCardToUpdate(null)
        }}
        onSuccess={handleUpdateSuccess}
        paymentMethod={cardToUpdate}
      />

      {showRemoveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 rounded-full">
                <Trash2 className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold">{t.settings.billing.removePaymentMethod}</h3>
            </div>

            <p className="text-gray-600 mb-6">
              {t.settings.billing.removeConfirm} {cardToRemove?.cardBrand} {t.settings.billing.cardEndingIn} {cardToRemove?.lastFour}? {t.settings.billing.cannotUndo}
            </p>

            {deleteError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{deleteError}</p>
              </div>
            )}

            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={cancelRemoveCard}
                disabled={isDeleting}
              >
                {t.settings.security.cancel}
              </Button>
              <Button
                variant="destructive"
                onClick={confirmRemoveCard}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700"
              >
                {isDeleting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {t.settings.billing.removing}
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4 mr-2" />
                    {t.settings.billing.removeCard}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}

export default PaymentMethod