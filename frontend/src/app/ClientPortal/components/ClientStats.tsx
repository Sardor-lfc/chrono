"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Users,
  Clock,
  DollarSign,
  Activity
} from 'lucide-react'
import { Client } from '../types/Client'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ClientStatsProps {
  clients: Client[]
}

export default function ClientStats({ clients }: ClientStatsProps) {
  const { t } = useTranslation()

  const totalActiveClients = clients.filter(c => c.status === 'active').length
  const totalBillableAmount = clients.reduce((sum, client) => sum + (client.billableAmount ?? 0), 0)
  const totalHoursSpent = clients.reduce((sum, client) => sum + (client.timeSpent ?? 0), 0)
  const averageRate = clients.length > 0
    ? Math.round(clients.reduce((sum, c) => sum + c.hourlyRate, 0) / clients.length)
    : 0

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6 sm:pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">{t.clientPortal.stats.activeClients}</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
          <div className="text-xl sm:text-2xl font-bold">{totalActiveClients}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6 sm:pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">{t.clientPortal.stats.totalRevenue}</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
          <div className="text-xl sm:text-2xl font-bold">${totalBillableAmount.toLocaleString()}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6 sm:pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">{t.clientPortal.stats.hoursTracked}</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
          <div className="text-xl sm:text-2xl font-bold">{totalHoursSpent}h</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6 sm:pb-2">
          <CardTitle className="text-xs sm:text-sm font-medium">{t.clientPortal.stats.avgRate}</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
          <div className="text-xl sm:text-2xl font-bold">${averageRate}</div>
        </CardContent>
      </Card>
    </div>
  )
} 