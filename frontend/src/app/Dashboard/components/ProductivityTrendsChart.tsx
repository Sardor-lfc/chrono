"use client";

import React from 'react';
import { Line } from 'react-chartjs-2';
import ChartCard from './ChartCard';

export default function ProductivityTrendsChart() {
  const productivityData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Focus Hours',
        data: [28, 32, 30, 35],
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      },
      {
        label: 'Total Hours',
        data: [45, 48, 44, 50],
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }
    ]
  };

  return (
    <ChartCard title="Productivity Trends">
      <Line 
        data={productivityData}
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
} 