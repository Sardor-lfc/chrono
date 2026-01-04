import type { ActivityDTO, ClientEntryDTO, ProjectEntryDTO, TaskEntryDTO, SessionDTO } from '@/types';

const ACTIVITIES_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/activities`;
const CLIENTS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/clients`;
const PROJECTS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/projects`;
const TASKS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`;
const SESSIONS_API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/sessions`;

export async function fetchCalendarData() {
  try {
    const [activities, clients, projects, tasks, sessions] = await Promise.all([
      fetchActivities(),
      fetchClients(),
      fetchProjects(),
      fetchTasks(),
      fetchSessions()
    ]);

    return {
      activities,
      clients,
      projects,
      tasks,
      sessions
    };
  } catch (error) {
    console.error('Error fetching calendar data:', error);
    throw error;
  }
}

export async function fetchActivities(): Promise<ActivityDTO[]> {
  try {
    const response = await fetch(ACTIVITIES_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching activities:', error);
    return [];
  }
}

export async function fetchClients(): Promise<ClientEntryDTO[]> {
  try {
    const response = await fetch(CLIENTS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching clients:', error);
    return [];
  }
}

export async function fetchProjects(): Promise<ProjectEntryDTO[]> {
  try {
    const response = await fetch(PROJECTS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export async function fetchTasks(): Promise<TaskEntryDTO[]> {
  try {
    const response = await fetch(TASKS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return [];
  }
}

export async function fetchSessions(): Promise<SessionDTO[]> {
  try {
    const response = await fetch(SESSIONS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return [];
  }
}

export async function createActivity(activityData: Omit<ActivityDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ActivityDTO> {
  try {
    const response = await fetch(ACTIVITIES_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(activityData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating activity:', error);
    throw error;
  }
}

export async function createClientEntry(clientData: Omit<ClientEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(CLIENTS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const savedClient = await response.json();
    return savedClient;
  } catch (error) {
    console.error('Error creating client entry:', error);
    throw error;
  }
}

export async function createProjectEntry(projectData: Omit<ProjectEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProjectEntryDTO> {
  try {
    const response = await fetch(PROJECTS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating project entry:', error);
    throw error;
  }
}

export async function createTaskEntry(taskData: Omit<TaskEntryDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<TaskEntryDTO> {
  try {
    const response = await fetch(TASKS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const savedTask = await response.json();
    return savedTask;
  } catch (error) {
    console.error('Error creating task entry:', error);
    throw error;
  }
}

export async function createSession(sessionData: Omit<SessionDTO, 'id' | 'createdAt' | 'updatedAt'>): Promise<SessionDTO> {
  try {
    const response = await fetch(SESSIONS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sessionData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const savedSession = await response.json();
    return savedSession;
  } catch (error) {
    console.error('Error creating session:', error);
    throw error;
  }
}

// update functions for drag and drop

export async function updateActivity(id: string | number, activityData: ActivityDTO): Promise<ActivityDTO> {
  try {
    const response = await fetch(`${ACTIVITIES_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(activityData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating activity:', error);
    throw error;
  }
}

export async function updateTask(id: string | number, taskData: TaskEntryDTO): Promise<TaskEntryDTO> {
  try {
    const response = await fetch(`${TASKS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
}

export async function updateSession(id: string | number, sessionData: SessionDTO): Promise<SessionDTO> {
  try {
    const response = await fetch(`${SESSIONS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sessionData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating session:', error);
    throw error;
  }
}

export async function updateProject(id: string | number, projectData: ProjectEntryDTO): Promise<ProjectEntryDTO> {
  try {
    const response = await fetch(`${PROJECTS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating project:', error);
    throw error;
  }
}

export async function updateClient(id: string | number, clientData: ClientEntryDTO): Promise<ClientEntryDTO> {
  try {
    const response = await fetch(`${CLIENTS_API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating client:', error);
    throw error;
  }
} 