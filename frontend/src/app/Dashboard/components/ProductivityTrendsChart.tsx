"use client";

import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useProductivityData } from '../hooks/useProductivityData';

const ProductivityTrendsChart = React.memo(function ProductivityTrendsChart() {
  const { productivityData, loading, error } = useProductivityData();

  // Memoize chart data BEFORE any conditional returns
  // This must be called on every render to follow React's Rules of Hooks
  const chartData = useMemo(() => ({
    labels: productivityData.labels,
    datasets: [
      {
        label: 'Focus Hours',
        data: productivityData.focusHours,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      },
      {
        label: 'Unfocused Hours',
        data: productivityData.unfocusedHours,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }
    ]
  }), [productivityData.labels, productivityData.focusHours, productivityData.unfocusedHours]);

  // Now we can do conditional returns after all hooks
  if (loading) {
    return (
      <ChartCard title="Productivity Trends">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading productivity data...</div>
        </div>
      </ChartCard>
    );
  }

  if (error) {
    return (
      <ChartCard title="Productivity Trends">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title="Productivity Trends">
      <Line 
        data={chartData}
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
          },
          elements: {
            point: {
              radius: 6,
              hoverRadius: 8
            }
          }
        }}
      />
    </ChartCard>
  );
})

export default ProductivityTrendsChart 