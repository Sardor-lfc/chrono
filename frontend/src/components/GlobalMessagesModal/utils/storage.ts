import { Conversation } from '../types'
import { STORAGE_KEYS, ERROR_MESSAGES } from '../constants'

/**
 * Loads conversations from localStorage
 */
export const loadConversationsFromStorage = (): Conversation[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS)
    if (stored) {
      return JSON.parse(stored)
    }
    return []
  } catch (error) {
    console.error(ERROR_MESSAGES.LOAD_CONVERSATIONS_FAILED, error)
    return []
  }
}

/**
 * Saves conversations to localStorage
 */
export const saveConversationsToStorage = (conversations: Conversation[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations))
  } catch (error) {
    console.error(ERROR_MESSAGES.SAVE_CONVERSATIONS_FAILED, error)
  }
}

/**
 * Clears all conversations from localStorage
 */
export const clearConversationsFromStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.CONVERSATIONS)
  } catch (error) {
    console.error('Error clearing conversations', error)
  }
}
