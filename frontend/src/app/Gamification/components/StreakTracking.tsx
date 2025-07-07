import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Flame, Trophy } from 'lucide-react'

interface StreakTrackingProps {
  currentStreak: number
  longestStreak: number
}

const StreakTracking: React.FC<StreakTrackingProps> = ({ currentStreak, longestStreak }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Streak Tracking</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0 bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-6 w-6" />
              Current Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">{currentStreak}</div>
              <div className="text-xl">Days</div>
              <p className="text-orange-100 mt-4">
                Keep it up! You're on fire 🔥
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              Personal Best
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">{longestStreak}</div>
              <div className="text-xl text-gray-600">Days</div>
              <p className="text-gray-600 mt-4">
                Your longest streak record
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Streak Calendar</CardTitle>
          <CardDescription>Your productivity journey over the past 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                  i < 15 ? 'bg-green-100 text-green-700' : 
                  i < 25 ? 'bg-orange-100 text-orange-700' : 
                  'bg-gray-100 text-gray-400'
                }`}
              >
                {30 - i}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-green-100 rounded"></div>
              <span>Active Day</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-orange-100 rounded"></div>
              <span>Partial Day</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-gray-100 rounded"></div>
              <span>Rest Day</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default StreakTracking 