"use client";

import React from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';

import { WeeklyData } from '../types';

interface WeeklyProgressChartProps {
  weeklyData: WeeklyData;
}

export default function WeeklyProgressChart({ weeklyData }: WeeklyProgressChartProps) {
  const weeklyProgressData = {
    labels: weeklyData.labels,
    datasets: [
      {
        label: 'Focus Time (hrs)',
        data: weeklyData.focusTime,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        borderRadius: 6
      },
      {
        label: 'Total Time (hrs)',
        data: weeklyData.totalTime,
        backgroundColor: 'rgba(156, 163, 175, 0.8)',
        borderColor: 'rgb(156, 163, 175)',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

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
} 