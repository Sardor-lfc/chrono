import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, MessageCircle, ThumbsUp, ThumbsDown, Download, FileText } from 'lucide-react'
import { Timesheet } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'

interface TimesheetsTabProps {
  timesheets: Timesheet[]
  onOpenCommentSystem: (type: 'timesheet', id: string) => void
}

const TimesheetsTab: React.FC<TimesheetsTabProps> = ({ timesheets, onOpenCommentSystem }) => {
  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Timesheet Approvals</h2>
        <Badge variant="outline" className="gap-1">
          <Clock className="h-4 w-4" />
          {timesheets.filter(t => t.status === 'pending').length} pending
        </Badge>
      </div>

      <div className="space-y-4">
        {timesheets.map((timesheet) => (
          <Card key={timesheet.id} className="shadow-lg border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{timesheet.week}</CardTitle>
                  <CardDescription>
                    {timesheet.projectName} • Submitted by {timesheet.submittedBy}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <Badge className={`${getStatusColor(timesheet.status)} border gap-1 mb-2`}>
                    {StatusIcon(timesheet.status)}
                    {timesheet.status}
                  </Badge>
                  <p className="text-sm text-gray-600">
                    {timesheet.totalHours}h @ ${timesheet.hourlyRate}/hr
                  </p>
                  <p className="font-bold text-lg">
                    ${(timesheet.totalHours * timesheet.hourlyRate).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Time Breakdown */}
              <div>
                <h4 className="font-medium mb-3">Time Breakdown</h4>
                <div className="space-y-2">
                  {timesheet.breakdown.map((entry, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium w-20">
                          {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="text-sm text-gray-600">{entry.task}</span>
                      </div>
                      <Badge variant="outline">{entry.hours}h</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {timesheet.status === 'pending' && (
                <div className="flex gap-2 pt-4 border-t">
                  <Button className="flex-1 gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={() => onOpenCommentSystem('timesheet', timesheet.id)}>
                    <MessageCircle className="h-4 w-4" />
                    Add Comment
                  </Button>
                  <Button variant="destructive" className="gap-2">
                    <ThumbsDown className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              )}

              {/* Comment System Link Preview */}
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-700">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Team Discussion</span>
                  <Badge variant="outline" className="text-xs bg-green-100 text-green-700">
                    Active
                  </Badge>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  Click "Add Comment" above to open the collaborative comment system for timesheet discussions
                </p>
              </div>

              {timesheet.status === 'approved' && (
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <FileText className="h-4 w-4" />
                    Generate Invoice
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default TimesheetsTab 