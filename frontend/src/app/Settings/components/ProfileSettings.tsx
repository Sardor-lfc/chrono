import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Building, Briefcase, Phone, Calendar, Camera, Globe, FileText, Save, Loader2 } from 'lucide-react';
import { TIMEZONE_OPTIONS, DEFAULT_TIMEZONE } from '../constants';
import { formatDate, getInitials } from '../utils';
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils';
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext';
import type { ThemeColors } from '@/contexts/ThemeContext';
import { useProfileForm } from './useProfileForm';
import { ProfileField } from './ProfileField';
import { ProfileLoading, ProfileAuthRequired, ProfileLoadError } from './ProfileStatusScreens';

interface ProfileSettingsProps {
  themeColors: ThemeColors;
}

export default function ProfileSettings({ themeColors }: ProfileSettingsProps) {
  const { t } = useTranslation();
  const { status, userProfile, loading, saving, error, success, fetchProfile, handleUpdate, handleSave } = useProfileForm();

  const textColor = getTextColor(themeColors.background);
  const subtextColor = getSubtextColor(themeColors.background);

  if (status === 'loading' || (status === 'authenticated' && loading)) {
    return <ProfileLoading />;
  }

  if (status === 'unauthenticated') {
    return <ProfileAuthRequired />;
  }

  if (error && !userProfile && status === 'authenticated') {
    return <ProfileLoadError error={error} onRetry={fetchProfile} />;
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
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">{error}</div>
          )}
          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">{success}</div>
          )}

          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={userProfile.photoId ? `/uploads/${userProfile.photoId}` : ''}
                  alt={userProfile.name}
                />
                <AvatarFallback className="text-lg">{getInitials(userProfile.name)}</AvatarFallback>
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
                <Badge variant="outline" className="text-xs transition-colors" style={{ borderColor: themeColors.accent, color: textColor }}>
                  <Calendar className="h-3 w-3 mr-1" />
                  {t.settings.profile.joined} {formatDate(userProfile.joinedDate)}
                </Badge>
                <Badge variant="outline" className="text-xs transition-colors" style={{ borderColor: themeColors.accent, color: textColor }}>
                  <Globe className="h-3 w-3 mr-1" />
                  {userProfile.timezone || DEFAULT_TIMEZONE}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProfileField
              id="name"
              label={t.settings.profile.fullName}
              value={userProfile.name}
              onChange={(v) => handleUpdate('name', v)}
              themeColors={themeColors}
            />
            <ProfileField
              id="email"
              label={t.settings.profile.email}
              value={userProfile.email}
              icon={Mail}
              readOnly
              themeColors={themeColors}
            />
            <ProfileField
              id="jobTitle"
              label={t.settings.profile.jobTitle}
              value={userProfile.jobTitle || ''}
              onChange={(v) => handleUpdate('jobTitle', v)}
              icon={Briefcase}
              placeholder={t.settings.profile.jobTitlePlaceholder}
              themeColors={themeColors}
            />
            <ProfileField
              id="company"
              label={t.settings.profile.company}
              value={userProfile.company || ''}
              onChange={(v) => handleUpdate('company', v)}
              icon={Building}
              placeholder={t.settings.profile.companyPlaceholder}
              themeColors={themeColors}
            />
            <ProfileField
              id="phoneNumber"
              label={t.settings.profile.phone}
              value={userProfile.phoneNumber || ''}
              onChange={(v) => handleUpdate('phoneNumber', v)}
              icon={Phone}
              placeholder={t.settings.profile.phonePlaceholder}
              themeColors={themeColors}
            />
            <ProfileField
              id="joinedDate"
              label={t.settings.profile.joinedDate}
              value={userProfile.joinedDate || ''}
              onChange={(v) => handleUpdate('joinedDate', v)}
              icon={Calendar}
              type="date"
              themeColors={themeColors}
            />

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
                    <option key={tz.value} value={tz.value}>{tz.label}</option>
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
}
