'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Brain, 
  Clock, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  AlertTriangle,
  CheckCircle,
  Calendar,
  BarChart3,
  Lightbulb,
  Cpu,
  Activity,
  PieChart
} from 'lucide-react';

const AIInsightsPage = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Mock data for AI predictions
  const timePredictions = [
    {
      project: "E-commerce Website Redesign",
      estimatedHours: 45,
      actualProgress: 32,
      confidence: 87,
      completion: "3 days",
      risk: "low"
    },
    {
      project: "Mobile App Development",
      estimatedHours: 120,
      actualProgress: 89,
      confidence: 92,
      completion: "5 days",
      risk: "medium"
    },
    {
      project: "Database Migration",
      estimatedHours: 28,
      actualProgress: 15,
      confidence: 78,
      completion: "2 days",
      risk: "high"
    }
  ];

  const taskCategories = [
    { category: "Development", billable: 85, nonBillable: 15, accuracy: 94 },
    { category: "Design", billable: 90, nonBillable: 10, accuracy: 88 },
    { category: "Meetings", billable: 45, nonBillable: 55, accuracy: 92 },
    { category: "Documentation", billable: 70, nonBillable: 30, accuracy: 86 },
    { category: "Testing", billable: 95, nonBillable: 5, accuracy: 97 }
  ];

  const workloadPredictions = [
    {
      name: "Sarah Chen",
      avatar: "/api/placeholder/32/32",
      currentLoad: 85,
      predictedLoad: 95,
      capacity: 40,
      skills: ["React", "TypeScript"],
      status: "overloaded"
    },
    {
      name: "Mike Rodriguez",
      avatar: "/api/placeholder/32/32",
      currentLoad: 65,
      predictedLoad: 70,
      capacity: 40,
      skills: ["Python", "Django"],
      status: "optimal"
    },
    {
      name: "Emma Thompson",
      avatar: "/api/placeholder/32/32",
      currentLoad: 45,
      predictedLoad: 60,
      capacity: 40,
      skills: ["UI/UX", "Figma"],
      status: "available"
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'optimal': return 'bg-blue-100 text-blue-800';
      case 'overloaded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl shadow-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                AI Insights Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Intelligent predictions and automation powered by machine learning
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Cpu className="h-3 w-3 mr-1" />
              AI Model: Active
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              <Activity className="h-3 w-3 mr-1" />
              Learning: 94% Accuracy
            </Badge>
          </div>
        </div>

        {/* AI Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Prediction Accuracy</p>
                  <p className="text-3xl font-bold">94.2%</p>
                  <p className="text-purple-200 text-xs mt-1">↑ 2.1% from last week</p>
                </div>
                <Target className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Auto-Categorized Tasks</p>
                  <p className="text-3xl font-bold">1,247</p>
                  <p className="text-blue-200 text-xs mt-1">This week</p>
                </div>
                <Zap className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Time Saved</p>
                  <p className="text-3xl font-bold">23.5h</p>
                  <p className="text-emerald-200 text-xs mt-1">Through automation</p>
                </div>
                <Clock className="h-8 w-8 text-emerald-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Workload Alerts</p>
                  <p className="text-3xl font-bold">3</p>
                  <p className="text-orange-200 text-xs mt-1">Require attention</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="predictions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm border">
            <TabsTrigger value="predictions" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Time Predictions
            </TabsTrigger>
            <TabsTrigger value="categorization" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Smart Categorization
            </TabsTrigger>
            <TabsTrigger value="workload" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Workload Management
            </TabsTrigger>
          </TabsList>

          {/* AI Time Predictions */}
          <TabsContent value="predictions" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-purple-600" />
                      AI Time Predictions
                    </CardTitle>
                    <CardDescription>
                      Machine learning predictions based on historical project data
                    </CardDescription>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">
                    ML Confidence: 89%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {timePredictions.map((project, index) => (
                  <div key={index} className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-100">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{project.project}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Estimated Hours</p>
                            <p className="font-medium text-gray-900">{project.estimatedHours}h</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Progress</p>
                            <p className="font-medium text-gray-900">{project.actualProgress}h logged</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Completion</p>
                            <p className="font-medium text-gray-900">{project.completion}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Confidence</p>
                            <p className="font-medium text-gray-900">{project.confidence}%</p>
                          </div>
                        </div>
                      </div>
                      <Badge className={getRiskColor(project.risk)}>
                        {project.risk} risk
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{Math.round((project.actualProgress / project.estimatedHours) * 100)}%</span>
                      </div>
                      <Progress 
                        value={(project.actualProgress / project.estimatedHours) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Smart Task Categorization */}
          <TabsContent value="categorization" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-blue-600" />
                      Smart Task Categorization
                    </CardTitle>
                    <CardDescription>
                      AI automatically categorizes tasks as billable/non-billable based on patterns
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {taskCategories.map((category, index) => (
                  <div key={index} className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{category.category}</h3>
                          <p className="text-sm text-gray-600">AI Accuracy: {category.accuracy}%</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">
                        Active
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Billable</span>
                          <span className="font-medium text-green-600">{category.billable}%</span>
                        </div>
                        <Progress value={category.billable} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Non-Billable</span>
                          <span className="font-medium text-orange-600">{category.nonBillable}%</span>
                        </div>
                        <Progress value={category.nonBillable} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Predictive Workload Management */}
          <TabsContent value="workload" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-emerald-600" />
                      Predictive Workload Management
                    </CardTitle>
                    <CardDescription>
                      AI forecasts team capacity and suggests optimal task distribution
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Optimization
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      Auto-Distribute Tasks
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {workloadPredictions.map((member, index) => (
                  <div key={index} className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-gray-900">{member.name}</h3>
                          <div className="flex gap-2 mt-1">
                            {member.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(member.status)}>
                        {member.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Current Load</span>
                          <span className="font-medium">{member.currentLoad}%</span>
                        </div>
                        <Progress value={member.currentLoad} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Predicted Load</span>
                          <span className="font-medium">{member.predictedLoad}%</span>
                        </div>
                        <Progress value={member.predictedLoad} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Weekly Capacity</span>
                          <span className="font-medium">{member.capacity}h</span>
                        </div>
                        <div className="text-xs text-gray-500">
                          Available: {Math.round(member.capacity * (1 - member.currentLoad / 100))}h
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* AI Recommendations Panel */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Lightbulb className="h-5 w-5" />
              AI Recommendations
            </CardTitle>
            <CardDescription className="text-indigo-100">
              Smart suggestions to optimize your team's productivity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-300" />
                  <span className="font-medium text-sm">Workload Alert</span>
                </div>
                <p className="text-sm text-indigo-100">
                  Sarah Chen is predicted to be overloaded. Consider redistributing 8 hours of work.
                </p>
              </div>
              
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-300" />
                  <span className="font-medium text-sm">Optimization</span>
                </div>
                <p className="text-sm text-indigo-100">
                  Move design tasks to Emma Thompson to improve overall efficiency by 15%.
                </p>
              </div>
              
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-blue-300" />
                  <span className="font-medium text-sm">Time Prediction</span>
                </div>
                <p className="text-sm text-indigo-100">
                  Database Migration project may exceed estimate by 5 hours. Adjust timeline accordingly.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIInsightsPage; 