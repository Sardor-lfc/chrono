import { TeamMemberDTO } from '@/lib/api/shared/types';

export interface WorkloadPrediction {
  id: number;
  name: string;
  avatar: string;
  currentLoad: number;
  predictedLoad: number;
  capacity: number;
  skills: string[];
  status: string;
  email: string;
  teamOfWork: string;
  currentTask: string;
  hoursToday: number;
  workload: number;
}

export interface TimePrediction {
  project: string;
  estimatedHours: number;
  actualProgress: number;
  confidence: number;
  completion: string;
  risk: string;
}

export interface TaskCategory {
  category: string;
  billable: number;
  nonBillable: number;
  accuracy: number;
}

export interface AIOverviewMetric {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  gradient: string;
}

export interface AIRecommendation {
  type: 'warning' | 'success' | 'info';
  title: string;
  description: string;
  icon: string;
  iconColor: string;
  show: boolean;
}

export type WorkloadStatus = 'available' | 'optimal' | 'overloaded';
export type RiskLevel = 'low' | 'medium' | 'high'; 