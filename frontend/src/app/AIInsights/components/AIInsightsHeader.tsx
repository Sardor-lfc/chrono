import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Brain, Cpu, Activity } from 'lucide-react';

interface AIInsightsHeaderProps {
  averageAccuracy: number;
}

const AIInsightsHeader: React.FC<AIInsightsHeaderProps> = ({ averageAccuracy }) => {
  return (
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
          Learning: {averageAccuracy}% Accuracy
        </Badge>
      </div>
    </div>
  );
};

export default AIInsightsHeader; 