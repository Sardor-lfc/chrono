import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Mail,
  Building,
  Briefcase,
  Phone,
  Clock,
  Calendar,
  Edit3,
  Camera,
  Globe,
  FileText,
  Save,
  Loader2,
  AlertTriangle,
  LogIn
} from 'lucide-react';
import { profileApi } from '@/lib/api/profile/profileApi';
import Link from 'next/link';
import { TIMEZONE_OPTIONS, DEFAULT_TIMEZONE, SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants';
import { formatDate, getInitials, getErrorMessage, logError } from '../utils';
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';

interface UserProfileData {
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

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface ProfileSettingsProps {
  themeColors: ThemeColors
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ themeColors }) => {
  const { data: session, status } = useSession();
  const { t } = useTranslation();
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const textColor = getTextColor(themeColors.background);
  const subtextColor = getSubtextColor(themeColors.background);

  // Fetch profile when user logs in
  useEffect(() => {
    if (status === 'authenticated' && session) {
      fetchProfile();
    } else if (status === 'unauthenticated') {
      setLoading(false);
    }
  }, [status, session]);

  // Loads user profile from API
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const profile = await profileApi.getProfile();
      setUserProfile(profile);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      logError('ProfileSettings.fetchProfile', err);
    } finally {
      setLoading(false);
    }
  };

  // Updates single profile field
  const handleUpdate = (field: string, value: string) => {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        [field]: value
      });
    }
  };

  // Saves profile changes to server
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

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      logError('ProfileSettings.handleSave', err);
    } finally {
      setSaving(false);
    }
  };

  if (status === 'loading' || (status === 'authenticated' && loading)) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center space-x-3">
          <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
          <span className="text-gray-600">{t.settings.profile.loading}</span>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex items-center justify-center h-64">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="text-lg">{t.settings.profile.authRequired}</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              {t.settings.profile.authRequiredDesc}
            </p>
            <Link href="/login">
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <LogIn className="w-4 h-4 mr-2" />
                {t.settings.profile.signIn}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error && !userProfile && status === 'authenticated') {
    return (
      <div className="flex items-center justify-center h-64">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="text-lg">{t.settings.profile.errorLoading}</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-red-600 text-sm">{error}</p>
            <Button onClick={fetchProfile} variant="outline" className="w-full">
              <Loader2 className="w-4 h-4 mr-2" />
              {t.settings.profile.tryAgain}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card
        className="shadow-lg transition-colors"
        style={{
          backgroundColor: `${themeColors.background}e6`,
          borderColor: getBorderColor(themeColors.accent, '40')
        }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
            <User className="h-5 w-5" style={{ color: themeColors.primary }} />
            {t.settings.profile.profileInfo}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Messages */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
              {success}
            </div>
          )}

          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={userProfile.photoId ? `/uploads/${userProfile.photoId}` : ''}
                  alt={userProfile.name}
                />
                <AvatarFallback className="text-lg">
                  {getInitials(userProfile.name)}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                variant="outline"
                className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold transition-colors" style={{ color: textColor }}>
                {userProfile.name}
              </h3>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>
                {userProfile.jobTitle || t.settings.profile.noJobTitle}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-xs transition-colors"
                  style={{
                    borderColor: themeColors.accent,
                    color: textColor
                  }}
                >
                  <Calendar className="h-3 w-3 mr-1" />
                  {t.settings.profile.joined} {formatDate(userProfile.joinedDate)}
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs transition-colors"
                  style={{
                    borderColor: themeColors.accent,
                    color: textColor
                  }}
                >
                  <Globe className="h-3 w-3 mr-1" />
                  {userProfile.timezone || DEFAULT_TIMEZONE}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" style={{ color: textColor }}>{t.settings.profile.fullName}</Label>
              <Input
                id="name"
                value={userProfile.name}
                onChange={(e) => handleUpdate('name', e.target.value)}
                style={{
                  backgroundColor: `${themeColors.background}99`,
                  borderColor: getBorderColor(themeColors.accent, '40'),
                  color: textColor
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" style={{ color: textColor }}>{t.settings.profile.email}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <Input
                  id="email"
                  value={userProfile.email}
                  className="pl-10"
                  readOnly
                  style={{
                    backgroundColor: `${themeColors.background}66`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: subtextColor
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobTitle" style={{ color: textColor }}>{t.settings.profile.jobTitle}</Label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <Input
                  id="jobTitle"
                  value={userProfile.jobTitle || ''}
                  onChange={(e) => handleUpdate('jobTitle', e.target.value)}
                  className="pl-10"
                  placeholder={t.settings.profile.jobTitlePlaceholder}
                  style={{
                    backgroundColor: `${themeColors.background}99`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: textColor
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company" style={{ color: textColor }}>{t.settings.profile.company}</Label>
              <div className="relative">
                <Building className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <Input
                  id="company"
                  value={userProfile.company || ''}
                  onChange={(e) => handleUpdate('company', e.target.value)}
                  className="pl-10"
                  placeholder={t.settings.profile.companyPlaceholder}
                  style={{
                    backgroundColor: `${themeColors.background}99`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: textColor
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber" style={{ color: textColor }}>{t.settings.profile.phone}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <Input
                  id="phoneNumber"
                  value={userProfile.phoneNumber || ''}
                  onChange={(e) => handleUpdate('phoneNumber', e.target.value)}
                  className="pl-10"
                  placeholder={t.settings.profile.phonePlaceholder}
                  style={{
                    backgroundColor: `${themeColors.background}99`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: textColor
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="joinedDate" style={{ color: textColor }}>{t.settings.profile.joinedDate}</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <Input
                  id="joinedDate"
                  type="date"
                  value={userProfile.joinedDate || ''}
                  onChange={(e) => handleUpdate('joinedDate', e.target.value)}
                  className="pl-10"
                  style={{
                    backgroundColor: `${themeColors.background}99`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: textColor
                  }}
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="timezone" style={{ color: textColor }}>{t.settings.profile.timezone}</Label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 h-4 w-4" style={{ color: themeColors.accent }} />
                <select
                  id="timezone"
                  value={userProfile.timezone || DEFAULT_TIMEZONE}
                  onChange={(e) => handleUpdate('timezone', e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: `${themeColors.background}99`,
                    borderColor: getBorderColor(themeColors.accent, '40'),
                    color: textColor
                  }}
                >
                  {TIMEZONE_OPTIONS.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="flex items-center gap-2" style={{ color: textColor }}>
              <FileText className="h-4 w-4" style={{ color: themeColors.accent }} />
              {t.settings.profile.bio}
            </Label>
            <textarea
              id="bio"
              value={userProfile.bio || ''}
              onChange={(e) => handleUpdate('bio', e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 resize-none"
              placeholder={t.settings.profile.bioPlaceholder}
              style={{
                backgroundColor: `${themeColors.background}99`,
                borderColor: getBorderColor(themeColors.accent, '40'),
                color: textColor
              }}
            />
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="text-white transition-colors"
              style={{ backgroundColor: themeColors.primary }}
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t.settings.profile.saving}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {t.settings.profile.saveChanges}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSettings; 