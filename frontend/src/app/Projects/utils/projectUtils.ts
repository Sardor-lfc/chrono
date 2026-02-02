import { ProjectEntry, CreateProjectData } from '@/types/ProjectEntry';
import { authFetch } from '@/lib/api/fetchWithRetry';

// Backend API URL - change this if your backend runs somewhere else
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;

// API functions for talking to the backend
export const projectApi = {
  // Gets all projects
  async getProjects(): Promise<ProjectEntry[]> {
    const response = await authFetch(`${API_BASE_URL}?paginated=false`);
    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`);
    }
    return response.json();
  },

  // Creates a new project
  async createProject(projectData: CreateProjectData): Promise<ProjectEntry> {
    const response = await authFetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) {
      throw new Error('Failed to create project');
    }
    return response.json();
  },

  // Updates an existing project
  async updateProject(id: number, projectData: ProjectEntry): Promise<ProjectEntry> {
    const response = await authFetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) {
      throw new Error('Failed to update project');
    }
    return response.json();
  },

  // Deletes a project
  async deleteProject(id: number): Promise<void> {
    const response = await authFetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete project');
    }
  },

  // Gets list of unique clients from all projects
  async getClients(): Promise<string[]> {
    const response = await authFetch(`${API_BASE_URL}/clients`);
    if (!response.ok) {
      return [];
    }
    return response.json();
  },
};

// Functions for formatting data for display
export const formatters = {
  // Formats number as USD currency (e.g. $1,234.56)
  currency: (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  },

  // Formats date string to readable format (e.g. 12/25/2023)
  date: (dateString: string): string => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return 'Invalid Date';
    }
  },

  // Formats status for display
  status: (status: string): string => {
    if (status === 'in-progress') return 'In Progress';
    if (status === 'completed') return 'Completed';
    return status;
  },
};

// Helper functions for project calculations
export const projectHelpers = {
  // Calculates how much of the budget has been used (0-100%)
  calculateCompletion: (timeSpent: number, budgetHours: number): number => {
    if (budgetHours <= 0) return 0;
    return Math.min(Math.round((timeSpent / budgetHours) * 100), 100);
  },

  // Calculates remaining budget in dollars
  calculateRemainingBudget: (
    budgetHours: number,
    timeSpent: number,
    hourlyRate: number
  ): number => {
    const remainingHours = Math.max(budgetHours - timeSpent, 0);
    return remainingHours * hourlyRate;
  },

  // Checks if project has gone over budget
  isOverBudget: (timeSpent: number, budgetHours: number): boolean => {
    return timeSpent > budgetHours;
  },

  // Creates a summary object with all key project metrics
  generateSummary: (project: ProjectEntry) => {
    const timeSpent = project.timeSpent || 0;
    const completion = projectHelpers.calculateCompletion(timeSpent, project.budgetHours);
    const remainingBudget = projectHelpers.calculateRemainingBudget(
      project.budgetHours,
      timeSpent,
      project.hourlyRate
    );

    return {
      name: project.name,
      client: project.client,
      status: project.status,
      completion: `${completion}%`,
      timeSpent: `${timeSpent}h`,
      budgetHours: `${project.budgetHours}h`,
      remainingBudget: formatters.currency(remainingBudget),
      isOverBudget: projectHelpers.isOverBudget(timeSpent, project.budgetHours),
      hourlyRate: formatters.currency(project.hourlyRate),
      totalBudget: formatters.currency(project.budgetHours * project.hourlyRate),
    };
  },
};

// Constants used throughout the Projects feature
export const PROJECT_CONSTANTS = {
  // Team options for the dropdown
  TEAM_OPTIONS: [
    'Development Team',
    'Design Team',
    'Marketing Team',
    'QA Team',
    'DevOps Team',
  ],

  // Task types that can be assigned to projects
  TASK_TYPES: [
    'Design',
    'Development',
    'Testing',
    'Deployment',
    'Documentation',
    'Code Review',
  ],

  // Status options with display labels and colors
  STATUS_OPTIONS: [
    { value: 'in-progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' },
  ],

  // Default values when creating a new project
  DEFAULT_PROJECT: {
    name: '',
    budgetHours: 40,
    client: '',
    tasks: [] as string[],
    hourlyRate: 75,
    team: 'Development Team',
  } as CreateProjectData,

  // Filter dropdown options
  FILTER_OPTIONS: {
    STATUS: [
      { value: 'all', label: 'All Status' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'completed', label: 'Completed' },
    ],
  },
};

// Validation functions for form data
export const validators = {
  // Validates project form data before submission
  validateProject: (data: CreateProjectData) => {
    const errors: string[] = [];

    if (!data.name.trim()) {
      errors.push('Project name is required');
    }

    if (data.budgetHours <= 0) {
      errors.push('Budget hours must be greater than 0');
    }

    if (!data.client.trim()) {
      errors.push('Client is required');
    }

    if (data.hourlyRate <= 0) {
      errors.push('Hourly rate must be greater than 0');
    }

    if (!data.team) {
      errors.push('Team selection is required');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  },
};
