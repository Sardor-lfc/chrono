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

export const PROJECTS = [
  "Project A",
  "Project B",
  "Project C",
  "Project D"
];

export const CLIENTS = [
  "Client A",
  "Client B",
  "Client C",
  "Client D"
];

// Fetch task names from Spring Boot API and populate TASKS array
let taskNames: string[] = [
  "Loading tasks...", // Temporary placeholder while fetching
];

const fetchTaskNames = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/tasks');
    if (response.ok) {
      const tasks = await response.json();
      // Extract unique task names from the API response
      const names = [...new Set(tasks.map((task: any) => task.taskName))].filter(Boolean) as string[];
      if (names.length > 0) {
        taskNames.length = 0; // Clear existing array
        taskNames.push(...names); // Add fetched task names
      }
    }
  } catch (error) {
    console.error('Error fetching tasks:', error);
    // Fallback to default tasks if API fails
    taskNames.length = 0;
    taskNames.push("Task 1", "Task 2", "Task 3", "Task 4");
  }
};

// Initialize with API data
fetchTaskNames();

export const TASKS = taskNames;

export const SESSION_TYPES = [
  "Meeting",
  "Workshop",
  "Training",
  "Break",
  "Other"
]; 