import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Bell, Mail, Smartphone, MessageSquare, Clock } from 'lucide-react'
import { NotificationSettings as NotificationSettingsType } from '../types'
import { NOTIFICATION_FREQUENCIES } from '../constants'
import {
  updateEmailNotification,
  updatePushNotification,
  updateInAppNotification
} from '../utils'
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface NotificationSettingsProps {
  notificationSettings: NotificationSettingsType
  onUpdate: (settings: Partial<NotificationSettingsType>) => void
  themeColors: ThemeColors
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({
  notificationSettings,
  onUpdate,
  themeColors
}) => {
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  // Handles email notification changes
  const handleEmailChange = (key: string, value: boolean) => {
    const update = updateEmailNotification(notificationSettings, key, value)
    onUpdate(update)
  }

  // Handles push notification changes
  const handlePushChange = (key: string, value: boolean) => {
    const update = updatePushNotification(notificationSettings, key, value)
    onUpdate(update)
  }

  // Handles in-app notification changes
  const handleInAppChange = (key: string, value: boolean) => {
    const update = updateInAppNotification(notificationSettings, key, value)
    onUpdate(update)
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
            <Bell className="h-5 w-5" style={{ color: themeColors.primary }} />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4" style={{ color: themeColors.accent }} />
              <Label htmlFor="frequency" className="font-medium transition-colors" style={{ color: textColor }}>
                Notification Frequency
              </Label>
            </div>
            <select
              id="frequency"
              value={notificationSettings.frequency}
              onChange={(e) => onUpdate({ frequency: e.target.value as any })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors"
              style={{
                borderColor: getBorderColor(themeColors.accent, '60'),
                backgroundColor: `${themeColors.background}99`,
                color: textColor
              }}
            >
              {NOTIFICATION_FREQUENCIES.map((freq) => (
                <option key={freq.value} value={freq.value}>
                  {freq.label}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <Card
        className="shadow-lg transition-colors"
        style={{
          backgroundColor: `${themeColors.background}e6`,
          borderColor: getBorderColor(themeColors.accent, '40')
        }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
            <Mail className="h-5 w-5" style={{ color: themeColors.primary }} />
            Email Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>
                Project Updates
              </p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>
                Get notified about project changes and milestones
              </p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.projectUpdates}
              onCheckedChange={(value) => handleEmailChange('projectUpdates', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Time Reminders</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Reminders to start/stop time tracking</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.timeReminders}
              onCheckedChange={(value) => handleEmailChange('timeReminders', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Team Invitations</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Notifications about team invitations and updates</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.teamInvitations}
              onCheckedChange={(value) => handleEmailChange('teamInvitations', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Weekly Reports</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Weekly time tracking summaries</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.weeklyReports}
              onCheckedChange={(value) => handleEmailChange('weeklyReports', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Security Alerts</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Important security notifications</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.security}
              onCheckedChange={(value) => handleEmailChange('security', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card
        className="shadow-lg transition-colors"
        style={{
          backgroundColor: `${themeColors.background}e6`,
          borderColor: getBorderColor(themeColors.accent, '40')
        }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
            <Smartphone className="h-5 w-5" style={{ color: themeColors.primary }} />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Timer Alerts</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Alerts when timer starts, stops, or reaches limits</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.timerAlerts}
              onCheckedChange={(value) => handlePushChange('timerAlerts', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Break Reminders</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Reminders to take breaks during work sessions</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.breakReminders}
              onCheckedChange={(value) => handlePushChange('breakReminders', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Task Deadlines</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Notifications about approaching deadlines</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.taskDeadlines}
              onCheckedChange={(value) => handlePushChange('taskDeadlines', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Team Messages</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Messages from team members</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.teamMessages}
              onCheckedChange={(value) => handlePushChange('teamMessages', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card
        className="shadow-lg transition-colors"
        style={{
          backgroundColor: `${themeColors.background}e6`,
          borderColor: getBorderColor(themeColors.accent, '40')
        }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
            <MessageSquare className="h-5 w-5" style={{ color: themeColors.primary }} />
            In-App Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Mentions</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>When someone mentions you in comments</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.mentions}
              onCheckedChange={(value) => handleInAppChange('mentions', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Comments</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>New comments on your projects or tasks</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.comments}
              onCheckedChange={(value) => handleInAppChange('comments', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Approvals</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Time entry approvals and rejections</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.approvals}
              onCheckedChange={(value) => handleInAppChange('approvals', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium transition-colors" style={{ color: textColor }}>Milestones</p>
              <p className="text-sm transition-colors" style={{ color: subtextColor }}>Project milestone completions</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.milestones}
              onCheckedChange={(value) => handleInAppChange('milestones', value)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default NotificationSettings 