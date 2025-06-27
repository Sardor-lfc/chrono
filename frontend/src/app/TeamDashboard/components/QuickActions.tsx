"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageCircle, Calendar, BarChart3 } from 'lucide-react'

const QuickActions: React.FC = () => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button variant="outline" className="w-full justify-start gap-2">
          <MessageCircle className="h-4 w-4" />
          Team Standup
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2">
          <Calendar className="h-4 w-4" />
          Schedule Meeting
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2">
          <BarChart3 className="h-4 w-4" />
          View Reports
        </Button>
      </CardContent>
    </Card>
  )
}

export default QuickActions 