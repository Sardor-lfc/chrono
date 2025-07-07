import { TeamMemberDTO } from '@/lib/api/shared/types';
import { WorkloadPrediction } from './types';

export const mapTeamMemberToWorkloadPrediction = (member: TeamMemberDTO): WorkloadPrediction => {
  const dailyCapacity = 8;
  const currentLoad = Math.min(Math.round((member.hoursToday || 0) / dailyCapacity * 100), 100);
  
  const predictedLoad = Math.min(currentLoad + Math.floor(Math.random() * 20) - 10, 100);
  
  let status = 'available';
  if (currentLoad >= 100) status = 'overloaded';
  else if (currentLoad >= 80) status = 'optimal';
  
  const skillsMap: { [key: string]: string[] } = {
    'Development': ['React', 'TypeScript', 'Node.js'],
    'Design': ['UI/UX', 'Figma', 'Photoshop'],
    'Backend': ['Java', 'Spring Boot', 'MySQL'],
    'Frontend': ['React', 'TypeScript', 'CSS'],
    'DevOps': ['Docker', 'AWS', 'CI/CD'],
    'QA': ['Testing', 'Selenium', 'Jest'],
    'Mobile': ['React Native', 'iOS', 'Android'],
    'Data': ['Python', 'SQL', 'Analytics']
  };
  
  const skills = skillsMap[member.teamOfWork] || [member.teamOfWork];
  
  return {
    id: member.id || 0,
    name: member.firstName || 'Unknown',
    avatar: member.avatar || '/api/placeholder/32/32',
    currentLoad,
    predictedLoad,
    capacity: 40,
    skills,
    status,
    email: member.email || '',
    teamOfWork: member.teamOfWork || '',
    currentTask: member.currentTask || 'No current task',
    hoursToday: member.hoursToday || 0,
    workload: member.workload || 0
  };
};

export const calculateTeamMetrics = (teamMembers: WorkloadPrediction[]) => {
  const overloadedCount = teamMembers.filter(member => member.status === 'overloaded').length;
  const totalHoursSaved = teamMembers.reduce((sum, member) => sum + member.hoursToday, 0);
  const averageAccuracy = teamMembers.length > 0 ? Math.round(
    teamMembers.reduce((sum, member) => sum + (member.currentLoad > 0 ? 95 : 85), 0) / teamMembers.length
  ) : 94;

  return {
    overloadedCount,
    totalHoursSaved,
    averageAccuracy
  };
};

export const generateMockTimePredictions = () => [
  {
    project: "E-commerce Website Redesign",
    estimatedHours: 45,
    actualProgress: 32,
    confidence: 87,
    completion: "3 days",
    risk: "low"
  },
  {
    project: "Mobile App Development",
    estimatedHours: 120,
    actualProgress: 89,
    confidence: 92,
    completion: "5 days",
    risk: "medium"
  },
  {
    project: "Database Migration",
    estimatedHours: 28,
    actualProgress: 15,
    confidence: 78,
    completion: "2 days",
    risk: "high"
  }
];

export const generateMockTaskCategories = () => [
  { category: "Development", billable: 85, nonBillable: 15, accuracy: 94 },
  { category: "Design", billable: 90, nonBillable: 10, accuracy: 88 },
  { category: "Meetings", billable: 45, nonBillable: 55, accuracy: 92 },
  { category: "Documentation", billable: 70, nonBillable: 30, accuracy: 86 },
  { category: "Testing", billable: 95, nonBillable: 5, accuracy: 97 }
]; 