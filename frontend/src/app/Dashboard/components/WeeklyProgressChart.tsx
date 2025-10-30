"use client";

import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useWeeklyData } from '../hooks/useWeeklyData';

const WeeklyProgressChart = React.memo(function WeeklyProgressChart() {
  const { weeklyData, loading, error } = useWeeklyData();

  // Memoize chart data BEFORE any conditional returns
  // This must be called on every render to follow React's Rules of Hooks
  const weeklyProgressData = useMemo(() => ({
    labels: weeklyData.labels,
    datasets: [
      {
        label: 'Work Time (hrs)',
        data: weeklyData.workTime,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        borderRadius: 6
      },
      {
        label: 'Free Time (hrs)',
        data: weeklyData.freeTime,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  }), [weeklyData.labels, weeklyData.workTime, weeklyData.freeTime]);

  // Now we can do conditional returns after all hooks
  if (loading) {
    return (
      <ChartCard title="Weekly Progress">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading weekly data...</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title="Weekly Progress">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title="Weekly Progress">
      <Bar 
        data={weeklyProgressData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
              labels: {
                padding: 20,
                usePointStyle: true
              }
            },
            tooltip: {
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              titleColor: '#1f2937',
              bodyColor: '#1f2937',
              borderColor: '#e5e7eb',
              borderWidth: 1,
              cornerRadius: 12
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              },
              ticks: {
                callback: function(value) {
                  return value + 'h';
                }
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }}
      />
    </ChartCard>
  );
})

export default WeeklyProgressChart 