import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Settings, 
  Lightbulb, 
  AlertCircle, 
  Info, 
  Star, 
  TrendingUp, 
  Target, 
  Clock, 
  CheckCircle 
} from 'lucide-react'
import { ProductivityInsight } from '../types'

interface ProductivityInsightsProps {
  productivityInsights: ProductivityInsight[]
}

const ProductivityInsights: React.FC<ProductivityInsightsProps> = ({ productivityInsights }) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'tip': return <Lightbulb className="h-5 w-5 text-blue-500" />
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'achievement': return <Star className="h-5 w-5 text-green-500" />
      case 'suggestion': return <Info className="h-5 w-5 text-purple-500" />
      default: return <Info className="h-5 w-5 text-gray-500" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'tip': return 'border-blue-200 bg-blue-50'
      case 'warning': return 'border-yellow-200 bg-yellow-50'
      case 'achievement': return 'border-green-200 bg-green-50'
      case 'suggestion': return 'border-purple-200 bg-purple-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Productivity Insights & Coaching</h2>
        <Button variant="outline" className="gap-2">
          <Settings className="h-4 w-4" />
          Insight Settings
        </Button>
      </div>

      <div className="space-y-4">
        {productivityInsights.map((insight) => (
          <Card key={insight.id} className={`shadow-lg border-2 ${getInsightColor(insight.type)}`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getInsightIcon(insight.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="capitalize">
                        {insight.impact} impact
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {insight.category}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{insight.description}</p>
                  
                  <div className="flex gap-2">
                    <Button size="sm">Apply Suggestion</Button>
                    <Button variant="outline" size="sm">Learn More</Button>
                    <Button variant="outline" size="sm">Dismiss</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Performance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Focus Score</span>
                  <span>87%</span>
                </div>
                <Progress value={87} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Time Management</span>
                  <span>92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Work-Life Balance</span>
                  <span>74%</span>
                </div>
                <Progress value={74} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-500" />
              Weekly Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="flex-1">Complete 40 hours of focused work</span>
                <Badge className="bg-green-100 text-green-700">Done</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-blue-500" />
                <span className="flex-1">Take breaks every 90 minutes</span>
                <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-gray-400" />
                <span className="flex-1">Limit meetings to 4 hours/day</span>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ProductivityInsights 