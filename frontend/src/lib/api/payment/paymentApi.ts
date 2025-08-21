// Payment Method API functions for Spring Boot integration

const PAYMENT_METHODS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/payment-methods`

// Payment Method DTO interface
export interface PaymentMethodDTO {
  id: number
  userId: string
  cardType: string
  cardBrand: string
  lastFour: string
  expiryMonth: number
  expiryYear: number
  cardholderName: string
  isPrimary?: boolean
  isActive?: boolean
  createdAt?: string
  updatedAt?: string
  expiryDate?: string
}

// -------------------------
// FETCH PAYMENT METHODS
// -------------------------
// Used to get all payment methods for a user
export async function fetchPaymentMethods(userId: string): Promise<PaymentMethodDTO[]> {
  try {
    const response = await fetch(`${PAYMENT_METHODS_API_URL}?userId=${userId}`, {
      method: 'GET',
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching payment methods:', error)
    throw error
  }
}

// -------------------------
// CREATE PAYMENT METHOD
// -------------------------
// Used when adding a new payment method
export async function createPaymentMethod(paymentData: Omit<PaymentMethodDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<PaymentMethodDTO> {
  try {
    const response = await fetch(PAYMENT_METHODS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    })
    
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error creating payment method:', error)
    throw error
  }
}

// -------------------------
// UPDATE PAYMENT METHOD
// -------------------------
// Used when editing a payment method
export async function updatePaymentMethod(id: number, paymentData: Partial<PaymentMethodDTO>): Promise<PaymentMethodDTO> {
  try {
    const response = await fetch(`${PAYMENT_METHODS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error updating payment method:', error)
    throw error
  }
}

// -------------------------
// DELETE PAYMENT METHOD
// -------------------------
// Used when removing a payment method (soft delete)
export async function deletePaymentMethod(id: number): Promise<void> {
  try {
    const response = await fetch(`${PAYMENT_METHODS_API_URL}/${id}`, {
      method: 'DELETE',
    })
    
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`)
    }
  } catch (error) {
    console.error('Error deleting payment method:', error)
    throw error
  }
}

// -------------------------
// GET PAYMENT METHOD BY ID
// -------------------------
// Used to fetch a single payment method for detailed view
export async function fetchPaymentMethodById(id: number): Promise<PaymentMethodDTO> {
  try {
    const response = await fetch(`${PAYMENT_METHODS_API_URL}/${id}`, {
      method: 'GET',
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching payment method by ID:', error)
    throw error
  }
}

// -------------------------
// UTILITY FUNCTIONS
// -------------------------

// Get card brand from card number
export function getCardBrand(cardNumber: string): string {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  if (/^4/.test(cleanNumber)) return 'Visa'
  if (/^5[1-5]/.test(cleanNumber)) return 'Mastercard'
  if (/^3[47]/.test(cleanNumber)) return 'American Express'
  if (/^6/.test(cleanNumber)) return 'Discover'
  
  return 'Unknown'
}

// Basic card number validation using Luhn algorithm
export function validateCardNumber(cardNumber: string): boolean {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  // Check if it's all digits and has reasonable length
  if (!/^\d{13,19}$/.test(cleanNumber)) {
    return false
  }
  
  // Luhn algorithm
  let sum = 0
  let isEven = false
  
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i])
    
    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }
    
    sum += digit
    isEven = !isEven
  }
  
  return sum % 10 === 0
}