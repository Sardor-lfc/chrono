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
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch('http://localhost:8080/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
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
    };
  },

  // Update user profile
  async updateProfile(profileData: ProfileUpdateData): Promise<void> {
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch('http://localhost:8080/api/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update profile');
    }
  },
}; 