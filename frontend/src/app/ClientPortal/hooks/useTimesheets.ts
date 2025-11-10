import { useState, useEffect } from 'react'
import { Timesheet } from '../types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export const useTimesheets = () => {
  const [timesheets, setTimesheets] = useState<Timesheet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch all timesheets
  const fetchTimesheets = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`${API_URL}/api/timesheets`)

      if (!response.ok) {
        throw new Error(`Failed to fetch timesheets: ${response.statusText}`)
      }

      const data = await response.json()

      // Transform the data to match frontend types
      const transformedData = data.map((timesheet: any) => ({
        id: timesheet.id.toString(),
        week: timesheet.week,
        projectName: timesheet.projectName,
        totalHours: timesheet.totalHours,
        hourlyRate: timesheet.hourlyRate,
        status: timesheet.status,
        submittedBy: timesheet.submittedBy,
        breakdown: (timesheet.breakdown || []).map((entry: any) => ({
          date: entry.date,
          hours: entry.hours,
          task: entry.task
        }))
      }))

      setTimesheets(transformedData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch timesheets')
      console.error('Error fetching timesheets:', err)
    } finally {
      setLoading(false)
    }
  }

  // Create a new timesheet
  const createTimesheet = async (timesheetData: Omit<Timesheet, 'id'>) => {
    try {
      const response = await fetch(`${API_URL}/api/timesheets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          week: timesheetData.week,
          projectId: parseInt(timesheetData.id || '0'), // This should come from project selection
          projectName: timesheetData.projectName,
          totalHours: timesheetData.totalHours,
          hourlyRate: timesheetData.hourlyRate,
          submittedBy: timesheetData.submittedBy,
          breakdown: timesheetData.breakdown
        }),
      })

      if (!response.ok) {
        throw new Error(`Failed to create timesheet: ${response.statusText}`)
      }

      const newTimesheet = await response.json()
      await fetchTimesheets() // Refresh the list
      return newTimesheet
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create timesheet')
      throw err
    }
  }

  // Update timesheet status (approve/reject)
  const updateTimesheetStatus = async (timesheetId: string, status: 'approved' | 'rejected' | 'pending') => {
    try {
      const response = await fetch(`${API_URL}/api/timesheets/${timesheetId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        throw new Error(`Failed to update timesheet status: ${response.statusText}`)
      }

      await fetchTimesheets() // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update timesheet status')
      throw err
    }
  }

  // Delete a timesheet
  const deleteTimesheet = async (timesheetId: string) => {
    try {
      const response = await fetch(`${API_URL}/api/timesheets/${timesheetId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error(`Failed to delete timesheet: ${response.statusText}`)
      }

      await fetchTimesheets() // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete timesheet')
      throw err
    }
  }

  useEffect(() => {
    fetchTimesheets()
  }, [])

  return {
    timesheets,
    loading,
    error,
    fetchTimesheets,
    createTimesheet,
    updateTimesheetStatus,
    deleteTimesheet
  }
}
