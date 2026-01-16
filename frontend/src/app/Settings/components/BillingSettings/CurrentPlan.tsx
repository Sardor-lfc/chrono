import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Crown } from 'lucide-react'
import { BillingInfo } from '../../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

export interface CurrentPlanProps {
  billingInfo: BillingInfo
  themeColors?: ThemeColors
}


const CurrentPlan: React.FC<CurrentPlanProps> = ({ billingInfo }) => {
  const { t } = useTranslation()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Crown className="h-5 w-5" />
          {t.settings.billing.currentPlan}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">{billingInfo.currentPlan.name}</h3>
            <p className="text-gray-600">
              ${billingInfo.currentPlan.price}/{billingInfo.currentPlan.period}
            </p>
            {billingInfo.currentPlan.renewalDate && (
              <p className="text-sm text-gray-500">
                {t.settings.billing.renewsOn} {formatDate(billingInfo.currentPlan.renewalDate)}
              </p>
            )}
          </div>

          <div className="text-right">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {t.settings.billing.currentPlanBadge}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default CurrentPlan