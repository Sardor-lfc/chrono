import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Plus, Users } from 'lucide-react'

interface Challenge {
  id: string
  title: string
  description: string
  type: 'daily' | 'weekly' | 'monthly'
  progress: number
  target: number
  reward: string
  difficulty: 'easy' | 'medium' | 'hard'
  expiresIn: string
  participants: number
}

interface ActiveChallengesProps {
  challenges: Challenge[]
}

const ActiveChallenges: React.FC<ActiveChallengesProps> = ({ challenges }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50 border-green-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'hard': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Active Challenges</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Join Challenge
        </Button>
      </div>

      <div className="space-y-4">
        {challenges.map((challenge) => (
          <Card key={challenge.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{challenge.title}</CardTitle>
                  <CardDescription>{challenge.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${getDifficultyColor(challenge.difficulty)} border`}>
                    {challenge.difficulty}
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Users className="h-3 w-3" />
                    {challenge.participants}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{challenge.progress}/{challenge.target}</span>
                </div>
                <Progress value={(challenge.progress / challenge.target) * 100} className="h-3" />
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Type</p>
                  <p className="font-semibold capitalize">{challenge.type}</p>
                </div>
                <div>
                  <p className="text-gray-600">Expires In</p>
                  <p className="font-semibold">{challenge.expiresIn}</p>
                </div>
                <div>
                  <p className="text-gray-600">Reward</p>
                  <p className="font-semibold text-green-600">{challenge.reward}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">Continue Challenge</Button>
                <Button variant="outline">View Details</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default ActiveChallenges 