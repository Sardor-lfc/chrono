"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

const WorkloadAlert: React.FC = () => {
  return (
    <Card className="shadow-lg border-0 border-l-4 border-l-red-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-600">
          <AlertTriangle className="h-5 w-5" />
          Workload Alert
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600 mb-3">
          Emily Watson is at 95% capacity. Consider redistributing tasks.
        </p>
        <Button size="sm" className="w-full">
          Rebalance Workload
        </Button>
      </CardContent>
    </Card>
  )
}

export default WorkloadAlert 

 