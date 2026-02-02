import axios from 'axios';
import { getSession } from 'next-auth/react';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const API_URL = `${BASE_URL}/api/theme-preferences`;

async function getAuthConfig() {
  const session = await getSession();
  const token = (session as any)?.accessToken;
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}

export interface ThemePreference {
  userEmail: string;
  selectedThemeId: string;
  fontSize: number;
  animationsEnabled: boolean;
  soundEnabled: boolean;
  language: string;
}

export interface CustomTheme {
  themeId: string;
  themeName: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  accentColor: string;
  cardBgColor?: string;
  borderColor?: string;
}

// Get user theme preferences
export const getUserThemePreference = async (email: string): Promise<ThemePreference> => {
  try {
    const url = `${API_URL}?email=${encodeURIComponent(email)}`;
    const config = await getAuthConfig();
    const response = await axios.get(url, config);
    return response.data;
  } catch (err) {
    return {
      userEmail: email,
      selectedThemeId: 'default-light',
      fontSize: 16,
      animationsEnabled: true,
      soundEnabled: true,
      language: 'en',
    };
  }
};

// Save user theme preferences
export const saveUserThemePreference = async (preference: ThemePreference): Promise<ThemePreference> => {
  const config = await getAuthConfig();
  const response = await axios.post(API_URL, preference, config);
  return response.data;
};

// Get user custom themes
export const getUserCustomThemes = async (email: string): Promise<CustomTheme[]> => {
  try {
    const url = `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`;
    const config = await getAuthConfig();
    const response = await axios.get(url, config);
    return response.data;
  } catch (err) {
    return [];
  }
};

// Create custom theme
export const createCustomTheme = async (email: string, theme: CustomTheme): Promise<CustomTheme> => {
  const url = `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`;
  const config = await getAuthConfig();
  const response = await axios.post(url, theme, config);
  return response.data;
};

// Delete custom theme
export const deleteCustomTheme = async (email: string, themeId: string): Promise<void> => {
  const url = `${API_URL}/custom-themes/${themeId}?email=${encodeURIComponent(email)}`;
  const config = await getAuthConfig();
  await axios.delete(url, config);
};
