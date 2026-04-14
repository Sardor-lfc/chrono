'use client'

import { NotificationList } from './components'
import { PageLayout } from '@/components/layout'

export default function NotificationsPage() {
  return (
    <PageLayout maxWidth="2xl">
      <NotificationList />
    </PageLayout>
  )
}
