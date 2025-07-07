import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Bell, Mail, Smartphone, MessageSquare, Clock } from 'lucide-react'
import { NotificationSettings as NotificationSettingsType } from '../types'

interface NotificationSettingsProps {
  notificationSettings: NotificationSettingsType
  onUpdate: (settings: Partial<NotificationSettingsType>) => void
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({ 
  notificationSettings, 
  onUpdate 
}) => {
  const updateEmailNotifications = (key: string, value: boolean) => {
    onUpdate({
      emailNotifications: {
        ...notificationSettings.emailNotifications,
        [key]: value
      }
    })
  }

  const updatePushNotifications = (key: string, value: boolean) => {
    onUpdate({
      pushNotifications: {
        ...notificationSettings.pushNotifications,
        [key]: value
      }
    })
  }

  const updateInAppNotifications = (key: string, value: boolean) => {
    onUpdate({
      inAppNotifications: {
        ...notificationSettings.inAppNotifications,
        [key]: value
      }
    })
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-gray-600" />
              <Label htmlFor="frequency" className="font-medium">Notification Frequency</Label>
            </div>
            <select
              id="frequency"
              value={notificationSettings.frequency}
              onChange={(e) => onUpdate({ frequency: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="immediate">Immediate</option>
              <option value="daily">Daily Digest</option>
              <option value="weekly">Weekly Summary</option>
              <option value="never">Never</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Email Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Project Updates</p>
              <p className="text-sm text-gray-600">Get notified about project changes and milestones</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.projectUpdates}
              onCheckedChange={(value) => updateEmailNotifications('projectUpdates', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Time Reminders</p>
              <p className="text-sm text-gray-600">Reminders to start/stop time tracking</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.timeReminders}
              onCheckedChange={(value) => updateEmailNotifications('timeReminders', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Team Invitations</p>
              <p className="text-sm text-gray-600">Notifications about team invitations and updates</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.teamInvitations}
              onCheckedChange={(value) => updateEmailNotifications('teamInvitations', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Weekly Reports</p>
              <p className="text-sm text-gray-600">Weekly time tracking summaries</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.weeklyReports}
              onCheckedChange={(value) => updateEmailNotifications('weeklyReports', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Security Alerts</p>
              <p className="text-sm text-gray-600">Important security notifications</p>
            </div>
            <Switch
              checked={notificationSettings.emailNotifications.security}
              onCheckedChange={(value) => updateEmailNotifications('security', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Timer Alerts</p>
              <p className="text-sm text-gray-600">Alerts when timer starts, stops, or reaches limits</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.timerAlerts}
              onCheckedChange={(value) => updatePushNotifications('timerAlerts', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Break Reminders</p>
              <p className="text-sm text-gray-600">Reminders to take breaks during work sessions</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.breakReminders}
              onCheckedChange={(value) => updatePushNotifications('breakReminders', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Task Deadlines</p>
              <p className="text-sm text-gray-600">Notifications about approaching deadlines</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.taskDeadlines}
              onCheckedChange={(value) => updatePushNotifications('taskDeadlines', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Team Messages</p>
              <p className="text-sm text-gray-600">Messages from team members</p>
            </div>
            <Switch
              checked={notificationSettings.pushNotifications.teamMessages}
              onCheckedChange={(value) => updatePushNotifications('teamMessages', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            In-App Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Mentions</p>
              <p className="text-sm text-gray-600">When someone mentions you in comments</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.mentions}
              onCheckedChange={(value) => updateInAppNotifications('mentions', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Comments</p>
              <p className="text-sm text-gray-600">New comments on your projects or tasks</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.comments}
              onCheckedChange={(value) => updateInAppNotifications('comments', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Approvals</p>
              <p className="text-sm text-gray-600">Time entry approvals and rejections</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.approvals}
              onCheckedChange={(value) => updateInAppNotifications('approvals', value)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Milestones</p>
              <p className="text-sm text-gray-600">Project milestone completions</p>
            </div>
            <Switch
              checked={notificationSettings.inAppNotifications.milestones}
              onCheckedChange={(value) => updateInAppNotifications('milestones', value)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default NotificationSettings 