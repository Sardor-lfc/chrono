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
  
  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
      console.log('Calendar handleTaskSubmit called with data:', data);
      
      const calculateHours = (startTime: string, endTime: string) => {
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      };
      
      const backendData = {
        taskName: data.task,
        description: data.description,
        hoursToSpend: calculateHours(data.startTime, data.endTime),
        budgetHours: calculateHours(data.startTime, data.endTime),
        project: "Default Project",
        team: "Default Team",
        status: "In Progress"
      };
      
      if (data.id) {
        // Update existing task
        const response = await fetch(`http://localhost:8080/api/tasks/${data.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          const updatedTask = await response.json();
          setTaskEntries(prev => prev.map(task => 
            task.id === data.id ? updatedTask : task
          ));
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Updated Successfully',
            data: updatedTask,
          });
        }
      } else {
        // Create new task
        const response = await fetch('http://localhost:8080/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(backendData),
        });

        if (response.ok) {
          const backendTask = await response.json();
          const frontendTask = {
            id: backendTask.id,
            startTime: data.startTime,
            endTime: data.endTime,
            task: backendTask.taskName,
            description: backendTask.description
          };
          
          setTaskEntries(prev => [...prev, frontendTask]);
          setSuccessModal({
            isOpen: true,
            title: 'Task Entry Added Successfully',
            data: frontendTask,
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
      const response = await fetch(`http://localhost:8080/api/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTaskEntries(prev => prev.filter(task => task.id !== taskId));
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
  };
} 