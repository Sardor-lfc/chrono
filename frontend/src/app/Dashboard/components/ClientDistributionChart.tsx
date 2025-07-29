"use client";

import React from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';

import { DailyStats } from '../types';

interface ClientDistributionChartProps {
  dailyStats: DailyStats;
}

export default function ClientDistributionChart({ dailyStats }: ClientDistributionChartProps) {
  const clientData = {
    labels: Object.keys(dailyStats.clientStats),
    datasets: [{
      label: 'Hours by Client',
      data: Object.values(dailyStats.clientStats).map(minutes => minutes / 60),
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(139, 92, 246, 0.8)'
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(16, 185, 129)',
        'rgb(245, 158, 11)',
        'rgb(139, 92, 246)'
      ],
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  return (
    <ChartCard title="Client Distribution">
      <Bar 
        data={clientData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              titleColor: '#1f2937',
              bodyColor: '#1f2937',
              borderColor: '#e5e7eb',
              borderWidth: 1,
              cornerRadius: 12,
              callbacks: {
                label: (context) => {
                  return `${context.label}: ${context.raw}h`;
                }
              }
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