// Calendar constants - dropdown options and form defaults
// Note: actual data is fetched via hooks (useProjectOptions, useClientOptions)
// these are just fallback values if the API is down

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

// fallback project names - used when API fails
export const PROJECTS = [
  "Project A",
  "Project B",
  "Project C",
  "Project D"
];

// fallback client names - used when API fails
export const CLIENTS = [
  "Client A",
  "Client B",
  "Client C",
  "Client D"
];

// fallback task names - used when API fails
export const TASKS = [
  "Task 1",
  "Task 2",
  "Task 3",
  "Task 4"
];

export const SESSION_TYPES = [
  "Meeting",
  "Workshop",
  "Training",
  "Break",
  "Other"
];
