"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  TrendingUp, 
  TrendingDown, 
  Brain, 
  AlertTriangle, 
  DollarSign, 
  Clock, 
  Activity, 
  Target,
  Calendar,
  Zap,
  BarChart3,
  PieChart,
  LineChart,
  Lightbulb,
  Shield,
  Users
} from 'lucide-react'

interface ProductivityData {
  date: string
  hours: number
  productivity: number
  category: string
}

interface BurnoutMetric {
  indicator: string
  value: number
  status: 'low' | 'medium' | 'high'
  trend: 'up' | 'down' | 'stable'
}

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('week')
  const [selectedMetric, setSelectedMetric] = useState('productivity')

  // Sample productivity heatmap data
  const heatmapData: ProductivityData[] = [
    { date: '2024-01-01', hours: 6.5, productivity: 85, category: 'Development' },
    { date: '2024-01-02', hours: 7.2, productivity: 92, category: 'Design' },
    { date: '2024-01-03', hours: 5.8, productivity: 78, category: 'Meetings' },
    { date: '2024-01-04', hours: 8.1, productivity: 95, category: 'Development' },
    { date: '2024-01-05', hours: 4.5, productivity: 65, category: 'Admin' },
    { date: '2024-01-06', hours: 0, productivity: 0, category: 'Rest' },
    { date: '2024-01-07', hours: 0, productivity: 0, category: 'Rest' },
  ]

  const burnoutMetrics: BurnoutMetric[] = [
    { indicator: 'Weekly Hours', value: 45, status: 'medium', trend: 'up' },
    { indicator: 'Overtime Frequency', value: 25, status: 'low', trend: 'down' },
    { indicator: 'Break Frequency', value: 60, status: 'medium', trend: 'stable' },
    { indicator: 'Work-Life Balance', value: 75, status: 'medium', trend: 'up' },
    { indicator: 'Stress Indicators', value: 35, status: 'low', trend: 'down' }
  ]

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 90) return 'bg-green-500'
    if (productivity >= 75) return 'bg-yellow-500'
    if (productivity >= 50) return 'bg-orange-500'
    if (productivity > 0) return 'bg-red-300'
    return 'bg-gray-200'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'high': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />
      default: return <div className="h-4 w-4 bg-gray-400 rounded-full" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Insights</h1>
            <p className="text-gray-600">Advanced productivity metrics and AI-powered recommendations</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button className="gap-2">
              <LineChart className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-l-4 border-l-blue-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Productivity Score</p>
                <p className="text-3xl font-bold text-blue-600">87</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">+5% from last week</span>
                </div>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Focus Time</p>
                <p className="text-3xl font-bold text-green-600">6.2h</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">+12% efficiency</span>
                </div>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Brain className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Burnout Risk</p>
                <p className="text-3xl font-bold text-yellow-600">Medium</p>
                <div className="flex items-center gap-1 mt-1">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm text-yellow-600">Monitor closely</span>
                </div>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Shield className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Weekly Profit</p>
                <p className="text-3xl font-bold text-purple-600">$2,450</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">18% margin</span>
                </div>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Productivity Heatmap */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Productivity Heatmap
              </CardTitle>
              <CardDescription>
                Visual representation of your most productive hours and days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-xs font-medium text-gray-500 p-2">
                      {day}
                    </div>
                  ))}
                  {heatmapData.map((data, index) => (
                    <div key={index} className="relative group">
                      <div 
                        className={`h-12 w-full rounded ${getProductivityColor(data.productivity)} cursor-pointer transition-all hover:ring-2 hover:ring-blue-300 flex items-center justify-center`}
                        title={`${data.date}: ${data.hours}h, ${data.productivity}% productivity`}
                      >
                        {data.hours > 0 && (
                          <span className="text-xs font-medium text-white">
                            {data.hours}h
                          </span>
                        )}
                      </div>
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                        {data.date}<br/>
                        {data.hours}h worked<br/>
                        {data.productivity}% productive<br/>
                        {data.category}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>Less</span>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 bg-gray-200 rounded"></div>
                      <div className="w-3 h-3 bg-red-300 rounded"></div>
                      <div className="w-3 h-3 bg-orange-500 rounded"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                      <div className="w-3 h-3 bg-green-500 rounded"></div>
                    </div>
                    <span>More</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Click on any day for detailed breakdown
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profitability Analysis */}
          <Card className="shadow-lg border-0 mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Profitability Analysis
              </CardTitle>
              <CardDescription>
                Revenue breakdown and profit margins by project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-800">Total Revenue</span>
                    </div>
                    <p className="text-2xl font-bold text-green-600">$13,250</p>
                    <p className="text-sm text-green-600">+23% from last month</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold text-blue-800">Total Costs</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">$10,800</p>
                    <p className="text-sm text-blue-600">18% operational</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-5 w-5 text-purple-600" />
                      <span className="font-semibold text-purple-800">Net Profit</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">$2,450</p>
                    <p className="text-sm text-purple-600">18.5% margin</p>
                  </div>
                </div>

                {/* Project Breakdown */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Project Profitability</h4>
                  {[
                    { name: 'E-commerce Platform', revenue: 8500, cost: 6800, margin: 20 },
                    { name: 'Mobile App Redesign', revenue: 3200, cost: 2800, margin: 12.5 },
                    { name: 'Website Optimization', revenue: 1550, cost: 1200, margin: 22.6 }
                  ].map((project, index) => (
                    <div key={index} className="p-4 bg-white border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{project.name}</span>
                        <Badge variant={project.margin > 20 ? 'default' : project.margin > 15 ? 'secondary' : 'outline'}>
                          {project.margin}% margin
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Revenue: ${project.revenue.toLocaleString()}</span>
                        <span>Cost: ${project.cost.toLocaleString()}</span>
                        <span className="font-medium text-green-600">
                          Profit: ${(project.revenue - project.cost).toLocaleString()}
                        </span>
                      </div>
                      <Progress value={project.margin * 3} className="mt-2" />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Burnout Detection */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Burnout Detection
              </CardTitle>
              <CardDescription>
                AI-powered wellness monitoring
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {burnoutMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{metric.indicator}</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            metric.status === 'low' ? 'bg-green-500' :
                            metric.status === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${metric.value}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{metric.value}%</span>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(metric.status)} border`}>
                    {metric.status}
                  </Badge>
                </div>
              ))}
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  <span className="font-medium text-orange-800">Recommendation</span>
                </div>
                <p className="text-sm text-orange-700">
                  You've worked 6+ hours without a break. Consider taking a 15-minute break to maintain productivity.
                </p>
                <Button size="sm" className="mt-2 bg-orange-600 hover:bg-orange-700">
                  Schedule Break
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  type: 'productivity',
                  message: 'You work best between 10 AM - 12 PM. Block this time for complex tasks.',
                  confidence: 95
                },
                {
                  type: 'prediction',
                  message: 'Project Alpha will need 12 more hours to complete based on current progress.',
                  confidence: 87
                },
                {
                  type: 'optimization',
                  message: 'Consider delegating Task XYZ to free up 3 hours for high-priority work.',
                  confidence: 92
                }
              ].map((insight, index) => (
                <div key={index} className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-blue-800">{insight.message}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="text-xs text-blue-600">
                          {insight.confidence}% confidence
                        </div>
                        <div className="flex-1 bg-blue-200 rounded-full h-1">
                          <div 
                            className="h-1 bg-blue-600 rounded-full"
                            style={{ width: `${insight.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Time Categories Breakdown */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Time Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { category: 'Development', hours: 18.5, color: 'bg-blue-500', percentage: 45 },
                { category: 'Design', hours: 8.2, color: 'bg-purple-500', percentage: 20 },
                { category: 'Meetings', hours: 6.1, color: 'bg-green-500', percentage: 15 },
                { category: 'Admin', hours: 4.9, color: 'bg-yellow-500', percentage: 12 },
                { category: 'Learning', hours: 3.3, color: 'bg-pink-500', percentage: 8 }
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <span className="text-sm text-gray-600">{item.hours}h</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{item.percentage}%</span>
                </div>
              ))}

              <Button variant="outline" className="w-full mt-4 gap-2">
                <BarChart3 className="h-4 w-4" />
                View Detailed Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard 