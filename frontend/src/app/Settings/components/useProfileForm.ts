import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { profileApi } from '@/lib/api/profile/profileApi';
import { SUCCESS_MESSAGES } from '../constants';
import { getErrorMessage, logError } from '../utils';

export interface UserProfileData {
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

export function useProfileForm() {
  const { data: session, status } = useSession();
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'authenticated' && session) {
      fetchProfile();
    } else if (status === 'unauthenticated') {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, session]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const profile = await profileApi.getProfile();
      setUserProfile(profile);
    } catch (err) {
      setError(getErrorMessage(err));
      logError('ProfileSettings.fetchProfile', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (field: string, value: string) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, [field]: value });
    }
  };

  const handleSave = async () => {
    if (!userProfile) return;

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      await profileApi.updateProfile({
        name: userProfile.name,
        photoId: userProfile.photoId,
        jobTitle: userProfile.jobTitle,
        joinedDate: userProfile.joinedDate,
        company: userProfile.company,
        phoneNumber: userProfile.phoneNumber,
        timezone: userProfile.timezone,
        bio: userProfile.bio,
      });

      setSuccess(SUCCESS_MESSAGES.PROFILE_UPDATED);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(getErrorMessage(err));
      logError('ProfileSettings.handleSave', err);
    } finally {
      setSaving(false);
    }
  };

  return { status, userProfile, loading, saving, error, success, fetchProfile, handleUpdate, handleSave };
}
