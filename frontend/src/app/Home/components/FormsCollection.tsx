"use client";

// this file now just re-exports from the forms folder
// we split the original 1200+ line file into separate components
// each form is now in its own file for easier maintenance

// re-export all form components so existing imports still work
export {
  ActivityForm,
  ProjectEntryForm,
  ClientEntryForm,
  TaskEntryForm,
  SessionForm,
  PlannedSessionForm,
  PlanScheduleForm
} from './forms';
