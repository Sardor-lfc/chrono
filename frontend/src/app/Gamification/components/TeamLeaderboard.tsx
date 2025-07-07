import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Crown, Medal, Star, Flame, TrendingUp, Settings, Eye, EyeOff } from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  avatar: string
  score: number
  rank: number
  badges: string[]
  streak: number
  weeklyHours: number
  trend: 'up' | 'down' | 'stable'
}

interface TeamLeaderboardProps {
  teamMembers: TeamMember[]
  loading: boolean
  error: string | null
  leaderboardVisible: boolean
  onToggleVisibility: () => void
}

const TeamLeaderboard: React.FC<TeamLeaderboardProps> = ({
  teamMembers,
  loading,
  error,
  leaderboardVisible,
  onToggleVisibility
}) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default: return <div className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Team Leaderboard</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleVisibility}
            className="gap-2"
          >
            {leaderboardVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {leaderboardVisible ? 'Hide' : 'Show'} Rankings
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Privacy Settings
          </Button>
        </div>
      </div>

      {leaderboardVisible && (
        <div className="space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              <span className="ml-2 text-gray-600">Loading team data...</span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Team Data</h3>
              <p className="text-red-600">{error}</p>
            </div>
          ) : teamMembers.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-yellow-800 mb-2">No Team Members Found</h3>
              <p className="text-yellow-600">No team members are currently available in the system.</p>
            </div>
          ) : (
            teamMembers.map((member) => (
              <Card key={member.id} className={`shadow-lg border-0 hover:shadow-xl transition-shadow ${
                member.name === 'You' ? 'ring-2 ring-purple-500 bg-purple-50' : ''
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12">
                      {member.rank === 1 && <Crown className="h-8 w-8 text-yellow-500" />}
                      {member.rank === 2 && <Medal className="h-8 w-8 text-gray-400" />}
                      {member.rank === 3 && <Medal className="h-8 w-8 text-amber-600" />}
                      {member.rank > 3 && (
                        <div className="text-2xl font-bold text-gray-400">#{member.rank}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{member.name}</h3>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="gap-1">
                            <Flame className="h-3 w-3" />
                            {member.streak} day streak
                          </Badge>
                          {getTrendIcon(member.trend)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">{member.score}</div>
                      <div className="text-sm text-gray-600">{member.weeklyHours}h this week</div>
                    </div>

                    <div className="flex gap-1">
                      {member.badges.slice(0, 3).map((badge, i) => (
                        <div key={i} className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                          <Star className="h-4 w-4 text-yellow-600" />
                        </div>
                      ))}
                      {member.badges.length > 3 && (
                        <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                          +{member.badges.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {!leaderboardVisible && (
        <Card className="shadow-lg border-0">
          <CardContent className="p-12 text-center">
            <EyeOff className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Leaderboard Hidden</h3>
            <p className="text-gray-600">Rankings are hidden for privacy. Click "Show Rankings" to view.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default TeamLeaderboard 