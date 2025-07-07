import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Lightbulb, BarChart3, CheckCircle } from 'lucide-react';
import { TaskCategory } from '../types';

interface SmartCategorizationProps {
  categories: TaskCategory[];
}

const SmartCategorization: React.FC<SmartCategorizationProps> = ({ categories }) => {
  return (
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
        {categories.map((category, index) => (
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
  );
};

export default SmartCategorization; 