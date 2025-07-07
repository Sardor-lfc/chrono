import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Calendar, AlertTriangle, Loader2 } from 'lucide-react';
import { WorkloadPrediction } from '../types';

interface WorkloadManagementProps {
  teamMembers: WorkloadPrediction[];
  loading: boolean;
  error: string | null;
}

const WorkloadManagement: React.FC<WorkloadManagementProps> = ({
  teamMembers,
  loading,
  error
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'optimal': return 'bg-blue-100 text-blue-800';
      case 'overloaded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-emerald-600" />
              Predictive Workload Management
            </CardTitle>
            <CardDescription>
              AI forecasts team capacity and suggests optimal task distribution
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Optimization
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
              Auto-Distribute Tasks
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {loading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-6 w-6 animate-spin text-emerald-600 mr-2" />
            <span className="text-gray-600">Loading team data...</span>
          </div>
        )}
        
        {error && (
          <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-4 w-4" />
              <span className="font-medium">Error loading team data</span>
            </div>
            <p className="text-red-600 text-sm mt-1">{error}</p>
          </div>
        )}
        
        {!loading && !error && teamMembers.length === 0 && (
          <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl text-center">
            <Users className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">No team members found. Add team members to see workload predictions.</p>
          </div>
        )}
        
        {!loading && !error && teamMembers.map((member, index) => (
          <div key={member.id || index} className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.email}</p>
                  <p className="text-sm text-gray-500">{member.teamOfWork}</p>
                  <div className="flex gap-2 mt-1">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <Badge className={getStatusColor(member.status)}>
                {member.status}
              </Badge>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Current Task:</p>
              <p className="text-sm font-medium text-gray-900">{member.currentTask}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Load</span>
                  <span className="font-medium">{member.currentLoad}%</span>
                </div>
                <Progress value={member.currentLoad} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Predicted Load</span>
                  <span className="font-medium">{member.predictedLoad}%</span>
                </div>
                <Progress value={member.predictedLoad} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Weekly Capacity</span>
                  <span className="font-medium">{member.capacity}h</span>
                </div>
                <div className="text-xs text-gray-500">
                  Available: {Math.round(member.capacity * (1 - member.currentLoad / 100))}h
                  {member.hoursToday > 0 && (
                    <span className="ml-2">Today: {member.hoursToday}h</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default WorkloadManagement; 