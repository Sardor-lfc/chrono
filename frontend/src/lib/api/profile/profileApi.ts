import { getSession } from "next-auth/react";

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
      throw new Error('No authentication token found. Please login first.');
    }

    const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      throw new Error('Failed to fetch profile');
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
      timezone: data.timezone || 'America/New_York',
      bio: data.bio,
      passwordLastChanged: data.passwordLastChanged,
    };
  },

  // Update user profile
  async updateProfile(profileData: ProfileUpdateData): Promise<void> {
    const session = await getSession();
    
    if (!session?.accessToken) {
      throw new Error('No authentication token found. Please login first.');
    }

    const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${session.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update profile');
    }
  },
}; 