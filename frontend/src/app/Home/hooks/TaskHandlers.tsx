"use client";

import { TaskEntryFormData } from "../types";

export function useTaskHandlers(
  setTaskEntries: React.Dispatch<React.SetStateAction<TaskEntryFormData[]>>,
  setSuccessModal: React.Dispatch<React.SetStateAction<{
    isOpen: boolean;
    title: string;
    data: any;
  }>>,
  setShowTaskForm: React.Dispatch<React.SetStateAction<boolean>>,
  setEditingTask: React.Dispatch<React.SetStateAction<TaskEntryFormData | null>>
) {

  // loads all tasks from the backend
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`);

      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.status}`);
      }

      const tasksData = await response.json();
      console.log('=== RAW TASKS FROM BACKEND ===', tasksData);

      if (!Array.isArray(tasksData)) {
        console.warn('Tasks response is not an array:', tasksData);
        setTaskEntries([]);
        return;
      }

      const transformedTasks = tasksData.map((task: any) => ({
        id: task.id,
        entryDate: task.entryDate || '',
        startTime: task.startTime || '09:00',
        endTime: task.endTime || '10:00',
        taskName: task.taskName || 'Unnamed Task',
        hoursToSpend: task.hoursToSpend || 0,
        budgetHours: task.budgetHours || 0,
        project: task.project || '',
        team: task.team || '',
        status: task.status || '',
        description: task.description || '',
        createdAt: task.createdAt,
      }));

      console.log('=== FORMATTED TASKS ===', transformedTasks);
      setTaskEntries(transformedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load tasks. Please try again.' }
      });
    }
  };

  // saves a task - creates new or updates existing
  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      // figure out how many hours based on start/end time
      const calculateHours = (startTime: string, endTime: string) => {
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      };

      // format data for the backend
      const backendData = {
        taskName: data.taskName,
        description: data.description,
        hoursToSpend: calculateHours(data.startTime, data.endTime),
        budgetHours: calculateHours(data.startTime, data.endTime),
        project: data.project || "Default Project",
        team: data.team || "Default Team",
        status: data.status || "In Progress"
      };

      if (data.id) {
        // updating existing task - use backendData not raw data
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (!response.ok) {
          throw new Error(`Failed to update task: ${response.status}`);
        }

        await fetchTasks();
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Updated Successfully',
          data: { message: 'Task entry has been updated successfully' },
        });
      } else {
        // creating new task
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (!response.ok) {
          throw new Error(`Failed to create task: ${response.status}`);
        }

        await fetchTasks();
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Added Successfully',
          data: { message: 'Task entry has been added successfully' },
        });
      }

      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Error submitting task:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save task. Please try again.' }
      });
    }
  };

  // opens the form with task data for editing
  const handleEditTask = (task: TaskEntryFormData) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  // removes a task from the system
  const handleDeleteTask = async (taskId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete task: ${response.status}`);
      }

      await fetchTasks();
      setSuccessModal({
        isOpen: true,
        title: 'Task Entry Deleted Successfully',
        data: { message: 'Task entry has been removed from your calendar' },
      });
    } catch (error) {
      console.error('Error deleting task:', error);
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not delete task. Please try again.' }
      });
    }
  };

  return {
    handleTaskSubmit,
    handleEditTask,
    handleDeleteTask,
    fetchTasks,
  };
}
