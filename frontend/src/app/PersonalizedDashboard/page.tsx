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
  Heart, 
  Dna, 
  Palette, 
  MapPin, 
  Cloud, 
  Calendar, 
  TrendingUp,
  Lightbulb,
  Clock,
  Target,
  Zap,
  Sun,
  Moon,
  Coffee,
  Activity,
  Smile,
  Meh,
  Frown,
  Star,
  Settings,
  Eye,
  Cpu,
  BarChart3,
  ThermometerSun
} from 'lucide-react';

const PersonalizedDashboardPage = () => {
  const [currentMood, setCurrentMood] = useState('focused');
  const [adaptiveMode, setAdaptiveMode] = useState(true);

  // Mock personalized data
  const personalityProfile = {
    type: "INTJ - The Architect",
    traits: {
      introversion: 72,
      intuition: 85,
      thinking: 78,
      judging: 81
    },
    workStyle: "Deep Focus",
    peakHours: "9:00 AM - 11:30 AM",
    preferredTaskTypes: ["Complex Problem Solving", "Strategic Planning", "Code Architecture"]
  };

  const behavioralPatterns = [
    {
      pattern: "Morning Deep Work",
      frequency: "Daily",
      effectiveness: 94,
      description: "Most productive during 9-11 AM for complex tasks",
      recommendation: "Schedule challenging work during this window"
    },
    {
      pattern: "Post-Lunch Dip",
      frequency: "Daily",
      effectiveness: 62,
      description: "Energy drops significantly after lunch",
      recommendation: "Plan light tasks or meetings during 1-3 PM"
    },
    {
      pattern: "Friday Focus Fade",
      frequency: "Weekly",
      effectiveness: 71,
      description: "Productivity decreases on Friday afternoons",
      recommendation: "Schedule admin tasks and planning for Fridays"
    }
  ];

  const moodBasedTasks = {
    focused: [
      { task: "Complete API architecture design", priority: "High", estimated: "2.5h", match: 95 },
      { task: "Code review for authentication module", priority: "Medium", estimated: "1h", match: 88 },
      { task: "Database optimization analysis", priority: "High", estimated: "3h", match: 92 }
    ],
    creative: [
      { task: "Design new user interface mockups", priority: "Medium", estimated: "2h", match: 91 },
      { task: "Brainstorm feature improvements", priority: "Low", estimated: "1h", match: 87 },
      { task: "Write technical blog post", priority: "Medium", estimated: "1.5h", match: 89 }
    ],
    collaborative: [
      { task: "Team standup meeting", priority: "High", estimated: "30m", match: 94 },
      { task: "Client requirements discussion", priority: "High", estimated: "1h", match: 90 },
      { task: "Code pair programming session", priority: "Medium", estimated: "2h", match: 85 }
    ]
  };

  const contextualSuggestions = [
    {
      context: "Weather: Rainy Day",
      suggestion: "Perfect indoor focus weather! Schedule deep work tasks.",
      icon: Cloud,
      action: "Optimize Schedule"
    },
    {
      context: "Calendar: Light Day",
      suggestion: "You have 4 free hours. Tackle that complex project you've been postponing.",
      icon: Calendar,
      action: "Block Time"
    },
    {
      context: "Location: Home Office",
      suggestion: "Home setup detected. Enable focus mode and minimize distractions.",
      icon: MapPin,
      action: "Enable Focus"
    },
    {
      context: "Time: Peak Hours",
      suggestion: "You're in your peak productivity window. Tackle high-priority tasks now.",
      icon: TrendingUp,
      action: "View Tasks"
    }
  ];

  const productivityDNA = {
    cognitiveStyle: "Analytical Thinker",
    energyPattern: "Morning Lark",
    focusType: "Deep Focus",
    collaborationStyle: "Selective Collaborator",
    stressResponse: "Problem Solver",
    learningStyle: "Visual-Kinesthetic"
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'focused': return Zap;
      case 'creative': return Lightbulb;
      case 'collaborative': return Heart;
      case 'tired': return Moon;
      default: return Smile;
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'focused': return 'from-blue-500 to-indigo-600';
      case 'creative': return 'from-purple-500 to-pink-600';
      case 'collaborative': return 'from-green-500 to-emerald-600';
      case 'tired': return 'from-gray-500 to-slate-600';
      default: return 'from-yellow-500 to-orange-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Your Personalized Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                AI-powered insights tailored to your unique work patterns
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Eye className="h-3 w-3 mr-1" />
              Adaptive UI: {adaptiveMode ? 'On' : 'Off'}
            </Badge>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setAdaptiveMode(!adaptiveMode)}
            >
              <Settings className="h-4 w-4 mr-2" />
              Personalization
            </Button>
          </div>
        </div>

        {/* Personal Productivity Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Productivity Score</p>
                  <p className="text-3xl font-bold">87%</p>
                  <p className="text-blue-200 text-xs mt-1">↑ 5% from yesterday</p>
                </div>
                <Target className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Focus Streak</p>
                  <p className="text-3xl font-bold">12 days</p>
                  <p className="text-purple-200 text-xs mt-1">Personal best!</p>
                </div>
                <Zap className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Energy Level</p>
                  <p className="text-3xl font-bold">High</p>
                  <p className="text-emerald-200 text-xs mt-1">Peak hours active</p>
                </div>
                <Activity className="h-8 w-8 text-emerald-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Mood Match</p>
                  <p className="text-3xl font-bold">94%</p>
                  <p className="text-orange-200 text-xs mt-1">Tasks aligned</p>
                </div>
                <Heart className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Mood & Context */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-pink-600" />
              Current State & Context
            </CardTitle>
            <CardDescription>
              AI-detected mood and environmental context for optimal task matching
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Mood Selection */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">How are you feeling right now?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['focused', 'creative', 'collaborative', 'tired'].map((mood) => {
                  const IconComponent = getMoodIcon(mood);
                  const isSelected = currentMood === mood;
                  return (
                    <Button
                      key={mood}
                      variant={isSelected ? "default" : "outline"}
                      className={`h-20 flex-col gap-2 ${
                        isSelected 
                          ? `bg-gradient-to-r ${getMoodColor(mood)} text-white hover:opacity-90` 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setCurrentMood(mood)}
                    >
                      <IconComponent className="h-6 w-6" />
                      <span className="capitalize text-sm">{mood}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Contextual Suggestions */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Smart Suggestions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contextualSuggestions.map((suggestion, index) => {
                  const IconComponent = suggestion.icon;
                  return (
                    <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <IconComponent className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 mb-1">{suggestion.context}</p>
                          <p className="text-sm text-gray-600 mb-3">{suggestion.suggestion}</p>
                          <Button size="sm" variant="outline" className="text-xs">
                            {suggestion.action}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm border">
            <TabsTrigger value="tasks" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Mood Tasks
            </TabsTrigger>
            <TabsTrigger value="patterns" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Patterns
            </TabsTrigger>
            <TabsTrigger value="dna" className="flex items-center gap-2">
              <Dna className="h-4 w-4" />
              Productivity DNA
            </TabsTrigger>
            <TabsTrigger value="personality" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Personality
            </TabsTrigger>
          </TabsList>

          {/* Mood-Based Tasks */}
          <TabsContent value="tasks" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <div className={`p-2 bg-gradient-to-r ${getMoodColor(currentMood)} rounded-lg`}>
                        {React.createElement(getMoodIcon(currentMood), { className: "h-5 w-5 text-white" })}
                      </div>
                      Tasks for {currentMood.charAt(0).toUpperCase() + currentMood.slice(1)} Mood
                    </CardTitle>
                    <CardDescription>
                      AI-matched tasks based on your current emotional and mental state
                    </CardDescription>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">
                    {moodBasedTasks[currentMood as keyof typeof moodBasedTasks]?.length || 0} tasks available
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {moodBasedTasks[currentMood as keyof typeof moodBasedTasks]?.map((task, index) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-100">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{task.task}</h3>
                        <div className="flex items-center gap-4 text-sm">
                          <Badge className={getPriorityColor(task.priority)}>
                            {task.priority}
                          </Badge>
                          <span className="text-gray-600">
                            <Clock className="h-3 w-3 inline mr-1" />
                            {task.estimated}
                          </span>
                          <span className="text-green-600 font-medium">
                            {task.match}% match
                          </span>
                        </div>
                      </div>
                      <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                        Start Task
                      </Button>
                    </div>
                    <Progress value={task.match} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Behavioral Patterns */}
          <TabsContent value="patterns" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                  Behavioral Pattern Recognition
                </CardTitle>
                <CardDescription>
                  AI-identified patterns in your work behavior and productivity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {behavioralPatterns.map((pattern, index) => (
                  <div key={index} className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{pattern.pattern}</h3>
                        <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <Badge variant="outline" className="bg-white">
                            {pattern.frequency}
                          </Badge>
                          <span className="text-green-600 font-medium">
                            {pattern.effectiveness}% effective
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-white/60 rounded-lg border border-green-200">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="h-4 w-4 text-green-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">AI Recommendation:</p>
                          <p className="text-sm text-gray-700 mt-1">{pattern.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Productivity DNA */}
          <TabsContent value="dna" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dna className="h-5 w-5 text-purple-600" />
                  Your Productivity DNA
                </CardTitle>
                <CardDescription>
                  Unique productivity profile based on comprehensive behavioral analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(productivityDNA).map(([key, value], index) => (
                    <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Star className="h-4 w-4 text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-700 font-medium">{value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Personality Profile */}
          <TabsContent value="personality" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-indigo-600" />
                  Personality-Based Workflows
                </CardTitle>
                <CardDescription>
                  Customized work processes based on your personality type
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Personality Type */}
                <div className="p-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-indigo-100 rounded-xl">
                      <Brain className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{personalityProfile.type}</h3>
                      <p className="text-sm text-gray-600">Work Style: {personalityProfile.workStyle}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(personalityProfile.traits).map(([trait, value], index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-indigo-600 mb-1">{value}%</div>
                        <div className="text-sm text-gray-600 capitalize">{trait}</div>
                        <Progress value={value} className="h-2 mt-2" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optimized Schedule */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Sun className="h-5 w-5 text-yellow-600" />
                      <h4 className="font-semibold text-gray-900">Peak Performance Hours</h4>
                    </div>
                    <p className="text-lg font-bold text-yellow-700 mb-2">{personalityProfile.peakHours}</p>
                    <p className="text-sm text-gray-600">Schedule your most challenging tasks during this window</p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="h-5 w-5 text-green-600" />
                      <h4 className="font-semibold text-gray-900">Preferred Task Types</h4>
                    </div>
                    <div className="space-y-2">
                      {personalityProfile.preferredTaskTypes.map((taskType, index) => (
                        <Badge key={index} variant="outline" className="bg-green-100 text-green-800 border-green-300 mr-2">
                          {taskType}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Adaptive UI Showcase */}
        {adaptiveMode && (
          <Card className="shadow-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Palette className="h-5 w-5" />
                Adaptive Interface Active
              </CardTitle>
              <CardDescription className="text-cyan-100">
                Your interface is automatically adjusting based on your behavior and preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="h-4 w-4 text-cyan-300" />
                    <span className="font-medium text-sm">Visual Adaptation</span>
                  </div>
                  <p className="text-sm text-cyan-100">
                    Color scheme optimized for your current energy level and time of day
                  </p>
                </div>
                
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="h-4 w-4 text-cyan-300" />
                    <span className="font-medium text-sm">Layout Learning</span>
                  </div>
                  <p className="text-sm text-cyan-100">
                    Widget placement adapting to your most frequently used features
                  </p>
                </div>
                
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-4 w-4 text-cyan-300" />
                    <span className="font-medium text-sm">Smart Suggestions</span>
                  </div>
                  <p className="text-sm text-cyan-100">
                    Contextual recommendations based on patterns and current state
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PersonalizedDashboardPage; 