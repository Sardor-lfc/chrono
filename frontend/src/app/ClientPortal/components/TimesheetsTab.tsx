import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, MessageCircle, ThumbsUp, ThumbsDown, Download, FileText, Plus } from 'lucide-react'
import { Timesheet } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'
import AddTimesheetForm from './AddTimesheetForm'

interface TimesheetsTabProps {
  timesheets: Timesheet[]
  onOpenCommentSystem: (type: 'timesheet', id: string) => void
  onCreateTimesheet?: (timesheet: any) => void
  projects?: any[]
}

const TimesheetsTab: React.FC<TimesheetsTabProps> = ({ timesheets, onOpenCommentSystem, onCreateTimesheet, projects = [] }) => {
  const [showAddForm, setShowAddForm] = useState(false)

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
        <h2 className="text-2xl font-bold">Timesheet Approvals</h2>
        <div className="flex gap-2 items-center">
          <Badge variant="outline" className="gap-1">
            <Clock className="h-4 w-4" />
            {timesheets.filter(t => t.status === 'pending').length} pending
          </Badge>
          <Button onClick={() => setShowAddForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Timesheet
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
          <Card className="shadow-lg border-0">
            <CardContent className="py-12">
              <div className="text-center">
                <Clock className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Timesheets Yet</h3>
                <p className="text-gray-600">There are no timesheets to display at the moment.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          timesheets.map((timesheet) => (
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
          ))
        )}
      </div>
    </div>
  )
}

export default TimesheetsTab 