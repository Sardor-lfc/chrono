import { fetchGet, fetchPost, fetchDelete } from '@/lib/api/fetchWithRetry';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const API_URL = `${BASE_URL}/api/theme-preferences`;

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

export const getUserThemePreference = async (email: string): Promise<ThemePreference> => {
  try {
    return await fetchGet<ThemePreference>(
      `${API_URL}?email=${encodeURIComponent(email)}`,
      { showToast: false }
    );
  } catch {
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

export const saveUserThemePreference = async (preference: ThemePreference): Promise<ThemePreference> => {
  return fetchPost<ThemePreference>(API_URL, preference, { showToast: false });
};

export const getUserCustomThemes = async (email: string): Promise<CustomTheme[]> => {
  try {
    return await fetchGet<CustomTheme[]>(
      `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`,
      { showToast: false }
    );
  } catch {
    return [];
  }
};

export const createCustomTheme = async (email: string, theme: CustomTheme): Promise<CustomTheme> => {
  return fetchPost<CustomTheme>(
    `${API_URL}/custom-themes?email=${encodeURIComponent(email)}`,
    theme
  );
};

export const deleteCustomTheme = async (email: string, themeId: string): Promise<void> => {
  await fetchDelete(
    `${API_URL}/custom-themes/${themeId}?email=${encodeURIComponent(email)}`
  );
};
