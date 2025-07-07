'use client';

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, PieChart, Users } from 'lucide-react';
import { fetchTeamMembers } from '@/lib/api/team/teamApi';
import { WorkloadPrediction } from './types';
import { 
  mapTeamMemberToWorkloadPrediction, 
  calculateTeamMetrics, 
  generateMockTimePredictions, 
  generateMockTaskCategories 
} from './utils';

import AIInsightsHeader from './components/AIInsightsHeader';
import AIOverviewCards from './components/AIOverviewCards';
import TimePredictions from './components/TimePredictions';
import SmartCategorization from './components/SmartCategorization';
import WorkloadManagement from './components/WorkloadManagement';
import AIRecommendations from './components/AIRecommendations';

const AIInsightsPage = () => {
  const [teamMembers, setTeamMembers] = useState<WorkloadPrediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTeamMembers = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching team members...');
        const members = await fetchTeamMembers();
        console.log('Fetched team members:', members);
        const workloadPredictions = members.map(mapTeamMemberToWorkloadPrediction);
        console.log('Mapped workload predictions:', workloadPredictions);
        setTeamMembers(workloadPredictions);
      } catch (err) {
        console.error('Error loading team members:', err);
        setError('Failed to load team data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadTeamMembers();
  }, []);

  const { overloadedCount, totalHoursSaved, averageAccuracy } = calculateTeamMetrics(teamMembers);

  const timePredictions = generateMockTimePredictions();
  const taskCategories = generateMockTaskCategories();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <AIInsightsHeader averageAccuracy={averageAccuracy} />

        <AIOverviewCards 
          averageAccuracy={averageAccuracy}
          totalHoursSaved={totalHoursSaved}
          overloadedCount={overloadedCount}
        />

        <Tabs defaultValue="predictions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm border">
            <TabsTrigger value="predictions" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Time Predictions
            </TabsTrigger>
            <TabsTrigger value="categorization" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Smart Categorization
            </TabsTrigger>
            <TabsTrigger value="workload" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Workload Management
            </TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="space-y-6">
            <TimePredictions predictions={timePredictions} />
          </TabsContent>

          <TabsContent value="categorization" className="space-y-6">
            <SmartCategorization categories={taskCategories} />
          </TabsContent>

          <TabsContent value="workload" className="space-y-6">
            <WorkloadManagement 
              teamMembers={teamMembers}
              loading={loading}
              error={error}
            />
          </TabsContent>
        </Tabs>

        <AIRecommendations 
          teamMembers={teamMembers}
          overloadedCount={overloadedCount}
        />
      </div>
    </div>
  );
};

export default AIInsightsPage; 