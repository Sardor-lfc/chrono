import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Zap, Clock, AlertTriangle } from 'lucide-react';

interface AIOverviewCardsProps {
  averageAccuracy: number;
  totalHoursSaved: number;
  overloadedCount: number;
}

const AIOverviewCards: React.FC<AIOverviewCardsProps> = ({
  averageAccuracy,
  totalHoursSaved,
  overloadedCount
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0 shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Prediction Accuracy</p>
              <p className="text-3xl font-bold">{averageAccuracy}%</p>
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
              <p className="text-3xl font-bold">{totalHoursSaved.toFixed(1)}h</p>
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
              <p className="text-3xl font-bold">{overloadedCount}</p>
              <p className="text-orange-200 text-xs mt-1">Require attention</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-200" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIOverviewCards; 