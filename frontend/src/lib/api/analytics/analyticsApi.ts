// =================================
// ANALYTICS PAGE API FUNCTIONS
// =================================
// This file contains all API functions used in the Analytics page
// Import this file in: src/app/Analytics/ and src/app/AdvancedAnalytics/

import { ActivityDTO, TimeCategoryDTO } from '../shared/types';

// Backend API endpoint for activities
const ACTIVITIES_API_URL = 'http://localhost:8080/api/activities';

// -------------------------
// FETCH ALL ACTIVITIES
// -------------------------
// Used to get raw activity data for analytics calculations
export async function fetchActivities(): Promise<ActivityDTO[]> {
  try {
    const response = await fetch(ACTIVITIES_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching activities:', error);
    throw error;
  }
}

// -------------------------
// CREATE NEW ACTIVITY
// -------------------------
// Used when logging time activities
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

// -------------------------
// HELPER FUNCTIONS FOR ANALYTICS
// -------------------------

// Calculate hours between two time strings (e.g., "10:30" or "14:15")
function calculateHours(startTime: string, endTime: string): number {
  try {
    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);
    
    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;
    
    let diffMinutes = endTotalMinutes - startTotalMinutes;
    
    // Handle overnight work (end time is next day)
    if (diffMinutes < 0) {
      diffMinutes += 24 * 60; // Add 24 hours in minutes
    }
    
    return diffMinutes / 60; // Convert to hours
  } catch (error) {
    console.error('Error calculating hours:', error);
    return 0;
  }
}

// Get predefined colors for different activity categories
function getCategoryColor(category: string, index: number): string {
  const colorMap: { [key: string]: string } = {
    'Development': 'bg-blue-500',
    'Design': 'bg-purple-500',
    'Meetings': 'bg-green-500',
    'Admin': 'bg-yellow-500',
    'Learning': 'bg-pink-500',
    'Testing': 'bg-orange-500',
    'Planning': 'bg-indigo-500',
    'Research': 'bg-teal-500',
    'Communication': 'bg-rose-500',
    'Documentation': 'bg-gray-500'
  };
  
  return colorMap[category] || `bg-gray-${400 + (index % 3) * 100}`;
}

// -------------------------
// FETCH TIME CATEGORIES FOR CHARTS
// -------------------------
// Used to display pie charts and analytics dashboards
export async function fetchTimeCategories(): Promise<TimeCategoryDTO[]> {
  try {
    const activities = await fetchActivities();
    
    // Group activities by category and calculate total hours
    const categoryHours: { [key: string]: number } = {};
    
    activities.forEach(activity => {
      const hours = calculateHours(activity.startTime, activity.endTime);
      if (categoryHours[activity.category]) {
        categoryHours[activity.category] += hours;
      } else {
        categoryHours[activity.category] = hours;
      }
    });
    
    // Calculate total hours to determine percentages
    const totalHours = Object.values(categoryHours).reduce((sum, hours) => sum + hours, 0);
    
    // Convert to TimeCategoryDTO array
    const timeCategories: TimeCategoryDTO[] = Object.entries(categoryHours)
      .map(([category, hours], index) => ({
        category,
        hours: Math.round(hours * 10) / 10, // Round to 1 decimal place
        color: getCategoryColor(category, index),
        percentage: totalHours > 0 ? Math.round((hours / totalHours) * 100) : 0
      }))
      .sort((a, b) => b.hours - a.hours); // Sort by hours descending
    
    return timeCategories;
  } catch (error) {
    console.error('Error fetching time categories:', error);
    // Return fallback data if API fails
    return [
      { category: 'Development', hours: 18.5, color: 'bg-blue-500', percentage: 45 },
      { category: 'Design', hours: 8.2, color: 'bg-purple-500', percentage: 20 },
      { category: 'Meetings', hours: 6.1, color: 'bg-green-500', percentage: 15 },
      { category: 'Admin', hours: 4.9, color: 'bg-yellow-500', percentage: 12 },
      { category: 'Learning', hours: 3.3, color: 'bg-pink-500', percentage: 8 }
    ];
  }
}

// -------------------------
// GET DAILY ACTIVITY SUMMARY
// -------------------------
// Used for dashboard widgets and daily reports
export async function getDailyActivitySummary(date: string): Promise<{ totalHours: number; categories: TimeCategoryDTO[] }> {
  try {
    const activities = await fetchActivities();
    
    // Filter activities for the specific date
    const dailyActivities = activities.filter(activity => {
      const activityDate = new Date(activity.createdAt || '').toISOString().split('T')[0];
      return activityDate === date;
    });
    
    // Calculate total hours and categories for the day
    const categoryHours: { [key: string]: number } = {};
    let totalHours = 0;
    
    dailyActivities.forEach(activity => {
      const hours = calculateHours(activity.startTime, activity.endTime);
      totalHours += hours;
      
      if (categoryHours[activity.category]) {
        categoryHours[activity.category] += hours;
      } else {
        categoryHours[activity.category] = hours;
      }
    });
    
    const categories: TimeCategoryDTO[] = Object.entries(categoryHours)
      .map(([category, hours], index) => ({
        category,
        hours: Math.round(hours * 10) / 10,
        color: getCategoryColor(category, index),
        percentage: totalHours > 0 ? Math.round((hours / totalHours) * 100) : 0
      }))
      .sort((a, b) => b.hours - a.hours);
    
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      categories
    };
  } catch (error) {
    console.error('Error fetching daily activity summary:', error);
    return { totalHours: 0, categories: [] };
  }
} 