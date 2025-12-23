import { getSession } from "next-auth/react";
import { PROFILE_ENDPOINTS, API_DEFAULTS, ERROR_MESSAGES } from '../../constants';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  photoId?: string;
  jobTitle?: string;
  joinedDate?: string;
  company?: string;
  phoneNumber?: string;
  timezone?: string;
  bio?: string;
  passwordLastChanged?: string;
}

interface ProfileUpdateData {
  name?: string;
  photoId?: string;
  jobTitle?: string;
  joinedDate?: string;
  company?: string;
  phoneNumber?: string;
  timezone?: string;
  bio?: string;
}

export const profileApi = {
  // Fetch user profile
  async getProfile(): Promise<UserProfile> {
    const session = await getSession();

    if (!session?.accessToken) {
      throw new Error(ERROR_MESSAGES.AUTH_REQUIRED);
    }

    const response = await fetch(PROFILE_ENDPOINTS.GET, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': API_DEFAULTS.CONTENT_TYPE,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error(ERROR_MESSAGES.AUTH_EXPIRED);
      }
      throw new Error(ERROR_MESSAGES.PROFILE_FETCH_FAILED);
    }

    const data = await response.json();

    // Transform the data to match frontend expectations
    return {
      id: data.id,
      name: data.name,
      email: data.email,
      photoId: data.photoId,
      jobTitle: data.jobTitle,
      joinedDate: data.joinedDate,
      company: data.company,
      phoneNumber: data.phoneNumber,
      timezone: data.timezone || API_DEFAULTS.TIMEZONE,
      bio: data.bio,
      passwordLastChanged: data.passwordLastChanged,
    };
  },

  // Update user profile
  async updateProfile(profileData: ProfileUpdateData): Promise<void> {
    const session = await getSession();

    if (!session?.accessToken) {
      throw new Error(ERROR_MESSAGES.AUTH_REQUIRED);
    }

    const response = await fetch(PROFILE_ENDPOINTS.UPDATE, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': API_DEFAULTS.CONTENT_TYPE,
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error(ERROR_MESSAGES.AUTH_EXPIRED);
      }
      const errorText = await response.text();
      throw new Error(errorText || ERROR_MESSAGES.PROFILE_UPDATE_FAILED);
    }
  },
}; 