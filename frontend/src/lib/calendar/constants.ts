export const ACTIVITY_CATEGORIES = [
  "Coding",
  "Browsing",
  "Work",
  "Study", 
  "Exercise",
  "Meeting",
  "Personal",
  "Reading",
  "Writing",
  "Design",
  "Testing",
  "Research",
  "Break",
  "Other"
];

// Fetch project names from Spring Boot API and populate PROJECTS array
let projectNames: string[] = ["Loading projects..."];

const fetchProjectNames = async () => {
  try {
    const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/projects');
    if (response.ok) {
      const projects = await response.json();
      const names = [...new Set(projects.map((project: any) => project.name))].filter(Boolean) as string[];
      if (names.length > 0) {
        projectNames.length = 0;
        projectNames.push(...names);
      }
    }
  } catch (error) {
    projectNames.length = 0;
    projectNames.push("Project A", "Project B", "Project C", "Project D");
  }
};

fetchProjectNames();
export const PROJECTS = projectNames;

// Fetch client names from Spring Boot API and populate CLIENTS array
let clientNames: string[] = ["Loading clients..."];

const fetchClientNames = async () => {
  try {
    const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/clients');
    if (response.ok) {
      const clients = await response.json();
      const names = [...new Set(clients.map((client: any) => client.clientName))].filter(Boolean) as string[];
      if (names.length > 0) {
        clientNames.length = 0;
        clientNames.push(...names);
      }
    }
  } catch (error) {
    console.error('Error fetching clients:', error);
    clientNames.length = 0;
    clientNames.push("Client A", "Client B", "Client C", "Client D");
  }
};

// Add a function to refresh client names (can be called from forms)
export const refreshClientNames = async () => {
  await fetchClientNames();
};

fetchClientNames();
export const CLIENTS = clientNames;

// Fetch task names from Spring Boot API and populate TASKS array
let taskNames: string[] = ["Loading tasks..."];

const fetchTaskNames = async () => {
  try {
    const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/tasks');
    if (response.ok) {
      const tasks = await response.json();
      const names = [...new Set(tasks.map((task: any) => task.taskName))].filter(Boolean) as string[];
      if (names.length > 0) {
        taskNames.length = 0;
        taskNames.push(...names);
      }
    }
  } catch (error) {
    taskNames.length = 0;
    taskNames.push("Task 1", "Task 2", "Task 3", "Task 4");
  }
};

fetchTaskNames();
export const TASKS = taskNames;

export const SESSION_TYPES = [
  "Meeting",
  "Workshop",
  "Training",
  "Break",
  "Other"
]; 