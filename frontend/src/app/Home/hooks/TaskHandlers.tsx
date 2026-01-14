"use client";

import { TaskEntryFormData } from "../types";
import {
  fetchTasks as apiFetchTasks,
  createTask as apiCreateTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from "@/lib/api/tasks/tasksApi";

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
  const fetchTasks = async () => {
    try {
      const tasksData = await apiFetchTasks();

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

      setTaskEntries(transformedTasks);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not load tasks. Please try again.' }
      });
    }
  };

  const handleTaskSubmit = async (data: TaskEntryFormData) => {
    try {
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
      };

      if (data.id) {
        await apiUpdateTask(data.id, backendData, data.status || "In Progress");
        await fetchTasks();
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Updated Successfully',
          data: { message: 'Task entry has been updated successfully' },
        });
      } else {
        await apiCreateTask(backendData);
        await fetchTasks();
        setSuccessModal({
          isOpen: true,
          title: 'Task Entry Added Successfully',
          data: { message: 'Task entry has been added successfully' },
        });
      }

      setShowTaskForm(false);
      setEditingTask(null);
    } catch (err) {
      setSuccessModal({
        isOpen: true,
        title: 'Error',
        data: { message: 'Could not save task. Please try again.' }
      });
    }
  };

  const handleEditTask = (task: TaskEntryFormData) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await apiDeleteTask(taskId);
      await fetchTasks();
      setSuccessModal({
        isOpen: true,
        title: 'Task Entry Deleted Successfully',
        data: { message: 'Task entry has been removed from your calendar' },
      });
    } catch (err) {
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
