// 
// PAYMENT METHOD API FUNCTIONS
// 

import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry';

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/payment-methods`;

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

// 
// FETCH PAYMENT METHODS
// 
export async function fetchPaymentMethods(userId: string): Promise<PaymentMethodDTO[]> {
  return fetchGet<PaymentMethodDTO[]>(`${API_BASE_URL}?userId=${userId}`);
}

// 
// CREATE PAYMENT METHOD
// 
export async function createPaymentMethod(
  paymentData: Omit<PaymentMethodDTO, 'id' | 'createdAt' | 'updatedAt'>
): Promise<PaymentMethodDTO> {
  return fetchPost<PaymentMethodDTO>(API_BASE_URL, paymentData);
}

// 
// UPDATE PAYMENT METHOD
// 
export async function updatePaymentMethod(id: number, paymentData: Partial<PaymentMethodDTO>): Promise<PaymentMethodDTO> {
  return fetchPut<PaymentMethodDTO>(`${API_BASE_URL}/${id}`, paymentData);
}

// 
// DELETE PAYMENT METHOD
// 
export async function deletePaymentMethod(id: number): Promise<void> {
  await fetchDelete(`${API_BASE_URL}/${id}`);
}

// 
// GET PAYMENT METHOD BY ID
// 
export async function fetchPaymentMethodById(id: number): Promise<PaymentMethodDTO> {
  return fetchGet<PaymentMethodDTO>(`${API_BASE_URL}/${id}`);
}

// 
// UTILITY FUNCTIONS
// 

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

  if (!/^\d{13,19}$/.test(cleanNumber)) {
    return false
  }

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
