import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain } from 'lucide-react';
import { TimePrediction } from '../types';

interface TimePredictionsProps {
  predictions: TimePrediction[];
}

const TimePredictions: React.FC<TimePredictionsProps> = ({ predictions }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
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
        {predictions.map((project, index) => (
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
  );
};

export default TimePredictions; 