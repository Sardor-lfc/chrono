"use client";

import { TaskEntryFormData } from "@/types/calendar-types";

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
  
  // Function to fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/tasks');
      if (response.ok) {
        const tasksData = await response.json();
        // Transform backend task data to frontend format
        const transformedTasks = tasksData.map((task: any) => ({
          id: task.id,
          startTime: task.startTime || '09:00',
          endTime: task.endTime || '10:00',
          taskName: task.taskName || 'Unnamed Task',
          hoursToSpend: task.hoursToSpend || 0,
          budgetHours: task.budgetHours || 0,
          project: task.project || '',
          team: task.team || '',
          status: task.status || '',
          description: task.description || ''
        }));
        setTaskEntries(transformedTasks);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };
  
  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      console.log('Calendar handleTaskSubmit called with data:', data);
      
      const calculateHours = (startTime: string, endTime: string) => {
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      };
      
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
        // Update existing task
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          // Refresh data from backend after successful update
          await fetchTasks();
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Updated Successfully',
            data: { message: 'Task entry has been updated successfully' },
          });
        }
      } else {
        // Create new task
        const response = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          // Refresh data from backend after successful creation
          await fetchTasks();
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Added Successfully',
            data: { message: 'Task entry has been added successfully' },
          });
        }
      }
      
      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Error submitting task:', error);
    }
  };

  const handleEditTask = (task: TaskEntryFormData) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh data from backend after successful deletion
        await fetchTasks();
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Deleted Successfully',
          data: { message: 'Task entry has been removed from your calendar' },
        });
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return {
    handleTaskSubmit,
    handleEditTask,
    handleDeleteTask,
    fetchTasks, // Export for initial data loading
  };
} 