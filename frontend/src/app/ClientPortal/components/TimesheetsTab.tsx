import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, MessageCircle, ThumbsUp, ThumbsDown, Download, FileText, Plus } from 'lucide-react'
import { Timesheet } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'
import AddTimesheetForm from './AddTimesheetForm'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface TimesheetsTabProps {
  timesheets: Timesheet[]
  onOpenCommentSystem: (type: 'timesheet', id: string) => void
  onCreateTimesheet?: (timesheet: any) => void
  projects?: any[]
}

const TimesheetsTab: React.FC<TimesheetsTabProps> = ({ timesheets, onOpenCommentSystem, onCreateTimesheet, projects = [] }) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  const handleCreateTimesheet = (timesheetData: any) => {
    if (onCreateTimesheet) {
      onCreateTimesheet(timesheetData)
    }
    setShowAddForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: textColor }}>
          {t.clientPortal.timesheets.title}
        </h2>
        <div className="flex gap-2 items-center">
          <Badge
            variant="outline"
            className="gap-1"
            style={{
              borderColor: themeColors.accent,
              color: themeColors.accent
            }}
          >
            <Clock className="h-4 w-4" />
            {timesheets.filter(ts => ts.status === 'pending').length} {t.clientPortal.timesheets.pending}
          </Badge>
          <Button
            onClick={() => setShowAddForm(true)}
            className="gap-2"
            style={{
              backgroundColor: themeColors.primary,
              color: getTextColor(themeColors.primary)
            }}
          >
            <Plus className="h-4 w-4" />
            {t.clientPortal.timesheets.addTimesheet}
          </Button>
        </div>
      </div>

      <AddTimesheetForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSubmit={handleCreateTimesheet}
        projects={projects}
      />

      <div className="space-y-4">
        {timesheets.length === 0 ? (
          <Card
            className="shadow-lg"
            style={{
              backgroundColor: themeColors.background,
              border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
            }}
          >
            <CardContent className="py-12">
              <div className="text-center">
                <Clock
                  className="h-12 w-12 mx-auto mb-4"
                  style={{ color: subtextColor }}
                />
                <h3
                  className="text-lg font-medium mb-2"
                  style={{ color: textColor }}
                >
                  {t.clientPortal.timesheets.noTimesheets}
                </h3>
                <p style={{ color: subtextColor }}>
                  {t.clientPortal.timesheets.noTimesheetsDesc}
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          timesheets.map((timesheet) => (
            <Card
              key={timesheet.id}
              className="shadow-lg"
              style={{
                backgroundColor: themeColors.background,
                border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
              }}
            >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg" style={{ color: textColor }}>
                    {timesheet.week}
                  </CardTitle>
                  <CardDescription style={{ color: subtextColor }}>
                    {timesheet.projectName} • {t.clientPortal.timesheets.submittedBy} {timesheet.submittedBy}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <Badge
                    className="gap-1 mb-2"
                    style={{
                      backgroundColor: themeColors.accent,
                      color: getTextColor(themeColors.accent),
                      border: `1px solid ${getBorderColor(themeColors.accent, '50')}`
                    }}
                  >
                    {StatusIcon(timesheet.status)}
                    {timesheet.status}
                  </Badge>
                  <p className="text-sm" style={{ color: subtextColor }}>
                    {timesheet.totalHours}h @ ${timesheet.hourlyRate}/hr
                  </p>
                  <p
                    className="font-bold text-lg"
                    style={{ color: themeColors.primary }}
                  >
                    ${(timesheet.totalHours * timesheet.hourlyRate).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Time Breakdown */}
              <div>
                <h4 className="font-medium mb-3" style={{ color: textColor }}>
                  {t.clientPortal.timesheets.timeBreakdown}
                </h4>
                <div className="space-y-2">
                  {timesheet.breakdown.map((entry, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded"
                      style={{
                        backgroundColor: getBorderColor(themeColors.secondary, '10')
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="text-sm font-medium w-20"
                          style={{ color: textColor }}
                        >
                          {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="text-sm" style={{ color: subtextColor }}>
                          {entry.task}
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        style={{
                          borderColor: themeColors.primary,
                          color: themeColors.primary
                        }}
                      >
                        {entry.hours}h
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {timesheet.status === 'pending' && (
                <div
                  className="flex gap-2 pt-4"
                  style={{ borderTop: `1px solid ${getBorderColor(themeColors.accent, '30')}` }}
                >
                  <Button
                    className="flex-1 gap-2"
                    style={{
                      backgroundColor: themeColors.primary,
                      color: getTextColor(themeColors.primary)
                    }}
                  >
                    <ThumbsUp className="h-4 w-4" />
                    {t.clientPortal.timesheets.approve}
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => onOpenCommentSystem('timesheet', timesheet.id)}
                    style={{
                      borderColor: themeColors.primary,
                      color: themeColors.primary
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.clientPortal.timesheets.addComment}
                  </Button>
                  <Button
                    variant="destructive"
                    className="gap-2"
                    style={{
                      backgroundColor: themeColors.accent,
                      color: getTextColor(themeColors.accent)
                    }}
                  >
                    <ThumbsDown className="h-4 w-4" />
                    {t.clientPortal.timesheets.reject}
                  </Button>
                </div>
              )}

              {/* Comment System Link Preview */}
              <div
                className="mt-4 p-3 rounded-lg"
                style={{
                  backgroundColor: getBorderColor(themeColors.accent, '15'),
                  border: `1px solid ${getBorderColor(themeColors.accent, '40')}`
                }}
              >
                <div className="flex items-center gap-2" style={{ color: themeColors.accent }}>
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">{t.clientPortal.timesheets.teamDiscussion}</span>
                  <Badge
                    variant="outline"
                    className="text-xs"
                    style={{
                      backgroundColor: getBorderColor(themeColors.accent, '20'),
                      borderColor: themeColors.accent,
                      color: themeColors.accent
                    }}
                  >
                    {t.clientPortal.timesheets.active}
                  </Badge>
                </div>
                <p className="text-xs mt-1" style={{ color: textColor }}>
                  {t.clientPortal.timesheets.discussionHint}
                </p>
              </div>

              {timesheet.status === 'approved' && (
                <div
                  className="flex gap-2 pt-4"
                  style={{ borderTop: `1px solid ${getBorderColor(themeColors.accent, '30')}` }}
                >
                  <Button
                    variant="outline"
                    className="gap-2"
                    style={{
                      borderColor: themeColors.primary,
                      color: themeColors.primary
                    }}
                  >
                    <Download className="h-4 w-4" />
                    {t.clientPortal.timesheets.downloadPdf}
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2"
                    style={{
                      borderColor: themeColors.primary,
                      color: themeColors.primary
                    }}
                  >
                    <FileText className="h-4 w-4" />
                    {t.clientPortal.timesheets.generateInvoice}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          ))
        )}
      </div>
    </div>
  )
}

export default TimesheetsTab 