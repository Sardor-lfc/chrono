import axios from 'axios';

// Use environment variable or fallback to localhost
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const API_URL = `${BASE_URL}/api/theme-preferences`;

export interface ThemePreference {
  userEmail: string;
  selectedThemeId: string;
  fontSize: number;
  animationsEnabled: boolean;
  soundEnabled: boolean;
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
    console.log('[ThemeService] GET theme preference:', url);
    const response = await axios.get(url);
    console.log('[ThemeService] Got preference:', response.data);
    return response.data;
  } catch (error) {
    console.error('[ThemeService] Error getting theme preference:', error);
    // return default if fetch fails
    return {
      userEmail: email,
      selectedThemeId: 'default-light',
      fontSize: 16,
      animationsEnabled: true,
      soundEnabled: true,
    };
  }
};

// Save user theme preferences
export const saveUserThemePreference = async (preference: ThemePreference): Promise<ThemePreference> => {
  try {
    console.log('[ThemeService] Saving preference for user:', preference.userEmail, 'theme:', preference.selectedThemeId);
    const response = await axios.post(API_URL, preference);
    console.log('[ThemeService] Save response:', response.data);
    return response.data;
  } catch (error) {
    console.error('[ThemeService] Error saving theme preference:', error);
    throw error;
  }
};

// Get user custom themes
export const getUserCustomThemes = async (email: string): Promise<CustomTheme[]> => {
  try {
    const url = `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('[ThemeService] Error getting custom themes:', error);
    return [];
  }
};

// Create custom theme
export const createCustomTheme = async (email: string, theme: CustomTheme): Promise<CustomTheme> => {
  const url = `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`;
  const response = await axios.post(url, theme);
  return response.data;
};

// Delete custom theme
export const deleteCustomTheme = async (email: string, themeId: string): Promise<void> => {
  const url = `${API_URL}/custom-themes/${themeId}?email=${encodeURIComponent(email)}`;
  await axios.delete(url);
};
