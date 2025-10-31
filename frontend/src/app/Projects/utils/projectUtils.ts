

import { ProjectEntry, CreateProjectData } from '@/types/ProjectEntry';

// API Base URL - Change this if backend URL changes
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;

/**
 * API Functions - Handle all communication with the backend
 */
export const projectApi = {
  /**
   * Fetch all projects from the backend
   * @returns Promise<ProjectEntry[]>
   */
  async getProjects(): Promise<ProjectEntry[]> {
    const response = await fetch(`${API_BASE_URL}?paginated=false`);
    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`);
    }
    return response.json();
  },

  /**
   * Create a new project
   * @param projectData - Project information to create
   * @returns Promise<ProjectEntry>
   */
  async createProject(projectData: CreateProjectData): Promise<ProjectEntry> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) {
      throw new Error('Failed to create project');
    }
    return response.json();
  },

  /**
   * Update an existing project
   * @param id - Project ID to update
   * @param projectData - Updated project information
   * @returns Promise<ProjectEntry>
   */
  async updateProject(id: number, projectData: ProjectEntry): Promise<ProjectEntry> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) {
      throw new Error('Failed to update project');
    }
    return response.json();
  },

  /**
   * Delete a project
   * @param id - Project ID to delete
   * @returns Promise<void>
   */
  async deleteProject(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete project');
    }
  },

  /**
   * Get unique list of clients from projects
   * @returns Promise<string[]>
   */
  async getClients(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/clients`);
    if (!response.ok) {
      return [];
    }
    return response.json();
  }
};

/**
 * Formatting Functions - Handle data display formatting
 */
export const formatters = {
  /**
   * Format currency amounts with proper locale and currency symbol
   * @param amount - Number to format as currency
   * @returns Formatted currency string (e.g., "$1,234.56")
   */
  currency: (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  },

  /**
   * Format dates to readable format
   * @param dateString - ISO date string or date-like string
   * @returns Formatted date string (e.g., "12/25/2023")
   */
  date: (dateString: string): string => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return 'Invalid Date';
    }
  },

  /**
   * Format project status for display
   * @param status - Project status ('in-progress' or 'completed')
   * @returns User-friendly status string
   */
  status: (status: string): string => {
    switch (status) {
      case 'in-progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  }
};

/**
 * Business Logic Helpers
 */
export const projectHelpers = {
  /**
   * Calculate project completion percentage based on time spent vs budget
   * @param timeSpent - Hours spent on project
   * @param budgetHours - Total budgeted hours
   * @returns Completion percentage (0-100)
   */
  calculateCompletion: (timeSpent: number, budgetHours: number): number => {
    if (budgetHours <= 0) return 0;
    return Math.min(Math.round((timeSpent / budgetHours) * 100), 100);
  },

  /**
   * Calculate remaining budget amount
   * @param budgetHours - Total budgeted hours
   * @param timeSpent - Hours already spent
   * @param hourlyRate - Rate per hour
   * @returns Remaining budget amount
   */
  calculateRemainingBudget: (budgetHours: number, timeSpent: number, hourlyRate: number): number => {
    const remainingHours = Math.max(budgetHours - timeSpent, 0);
    return remainingHours * hourlyRate;
  },

  /**
   * Check if project is over budget
   * @param timeSpent - Hours spent on project
   * @param budgetHours - Total budgeted hours
   * @returns True if over budget
   */
  isOverBudget: (timeSpent: number, budgetHours: number): boolean => {
    return timeSpent > budgetHours;
  },

  /**
   * Generate project summary for reports
   * @param project - Project data
   * @returns Summary object with key metrics
   */
  generateSummary: (project: ProjectEntry) => {
    const completion = projectHelpers.calculateCompletion(project.timeSpent || 0, project.budgetHours);
    const remainingBudget = projectHelpers.calculateRemainingBudget(
      project.budgetHours, 
      project.timeSpent || 0, 
      project.hourlyRate
    );
    const isOverBudget = projectHelpers.isOverBudget(project.timeSpent || 0, project.budgetHours);

    return {
      name: project.name,
      client: project.client,
      status: project.status,
      completion: `${completion}%`,
      timeSpent: `${project.timeSpent || 0}h`,
      budgetHours: `${project.budgetHours}h`,
      remainingBudget: formatters.currency(remainingBudget),
      isOverBudget,
      hourlyRate: formatters.currency(project.hourlyRate),
      totalBudget: formatters.currency(project.budgetHours * project.hourlyRate)
    };
  }
};

/**
 * Constants and Configuration
 */
export const PROJECT_CONSTANTS = {
  // Predefined team options
  TEAM_OPTIONS: [
    'Development Team',
    'Design Team',
    'Marketing Team',
    'QA Team',
    'DevOps Team'
  ],

  // Available task types
  TASK_TYPES: [
    'Design',
    'Development', 
    'Testing',
    'Deployment',
    'Documentation',
    'Code Review'
  ],

  // Status options
  STATUS_OPTIONS: [
    { value: 'in-progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' }
  ],

  // Default form values
  DEFAULT_PROJECT: {
    name: '',
    budgetHours: 40,
    client: '',
    tasks: [] as string[],
    hourlyRate: 75,
    team: 'Development Team'
  } as CreateProjectData,

  FILTER_OPTIONS: {
    STATUS: [
      { value: 'all', label: 'All Status' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'completed', label: 'Completed' }
    ]
  }
};

/**
 * Validation Functions
 */
export const validators = {
  /**
   * Validate project form data
   * @param data - Project form data to validate
   * @returns Object with validation results
   */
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
      errors
    };
  }
}; 