import axios from 'axios';

const API_URL = 'http://localhost:8080/api/theme-preferences';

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
}

// Get user theme preferences
export const getUserThemePreference = async (email: string): Promise<ThemePreference> => {
  const response = await axios.get(`${API_URL}?email=${encodeURIComponent(email)}`);
  return response.data;
};

// Save user theme preferences
export const saveUserThemePreference = async (preference: ThemePreference): Promise<ThemePreference> => {
  const response = await axios.post(API_URL, preference);
  return response.data;
};

// Get user custom themes
export const getUserCustomThemes = async (email: string): Promise<CustomTheme[]> => {
  const response = await axios.get(`${API_URL}/custom-themes?email=${encodeURIComponent(email)}`);
  return response.data;
};

// Create custom theme
export const createCustomTheme = async (email: string, theme: CustomTheme): Promise<CustomTheme> => {
  const response = await axios.post(
    `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`,
    theme
  );
  return response.data;
};

// Delete custom theme
export const deleteCustomTheme = async (email: string, themeId: string): Promise<void> => {
  await axios.delete(
    `${API_URL}/custom-themes/${themeId}?email=${encodeURIComponent(email)}`
  );
};
