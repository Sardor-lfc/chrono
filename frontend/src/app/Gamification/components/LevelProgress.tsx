import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

interface LevelProgressProps {
  level: number
  totalPoints: number
  nextLevelPoints: number
}

const LevelProgress: React.FC<LevelProgressProps> = ({ level, totalPoints, nextLevelPoints }) => {
  const progressPercentage = (totalPoints / nextLevelPoints) * 100

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">Level {level}</CardTitle>
            <CardDescription className="text-purple-100">
              {nextLevelPoints - totalPoints} XP to next level
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{totalPoints}</div>
            <div className="text-sm text-purple-100">Total XP</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {level + 1}</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <Progress 
            value={progressPercentage} 
            className="h-3 bg-white/20"
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default LevelProgress 