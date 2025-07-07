import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { WorkloadPrediction } from '../types';

interface AIRecommendationsProps {
  teamMembers: WorkloadPrediction[];
  overloadedCount: number;
}

const AIRecommendations: React.FC<AIRecommendationsProps> = ({ teamMembers, overloadedCount }) => {
  const hasAvailableMembers = teamMembers.some(member => member.status === 'available');

  return (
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
          {overloadedCount > 0 && (
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-300" />
                <span className="font-medium text-sm">Workload Alert</span>
              </div>
              <p className="text-sm text-indigo-100">
                {overloadedCount} team member{overloadedCount > 1 ? 's are' : ' is'} overloaded. Consider redistributing tasks.
              </p>
            </div>
          )}
          
          {hasAvailableMembers && (
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-green-300" />
                <span className="font-medium text-sm">Optimization</span>
              </div>
              <p className="text-sm text-indigo-100">
                Available team members can take on additional tasks to improve efficiency.
              </p>
            </div>
          )}
          
          <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-blue-300" />
              <span className="font-medium text-sm">Time Prediction</span>
            </div>
            <p className="text-sm text-indigo-100">
              Based on current workload patterns, consider adjusting project timelines.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIRecommendations; 