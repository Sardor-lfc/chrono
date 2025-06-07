"use client";

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface DailyStats {
  totalMinutes: {
    work: number;
    focus: number;
    meetings: number;
    breaks: number;
    other: number;
  };
  clientStats: { [key: string]: number };
  projectStats: { [key: string]: number };
  taskStats: { [key: string]: number };
  categoryStats: { [key: string]: number };
}

interface PieChartProps {
  dailyStats?: DailyStats;
}

// Helper function to format minutes to hours
const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  }
  return `${mins}m`;
};

const formatHours = (minutes: number) => {
  return (minutes / 60).toFixed(1);
};

export default function PieChart({ dailyStats }: PieChartProps) {
  // Use real data if available, otherwise show empty state
  const stats = dailyStats?.totalMinutes || {
    work: 0,
    focus: 0,
    meetings: 0,
    breaks: 0,
    other: 0
  };

  // Calculate total tracked time
  const totalTracked = stats.focus + stats.meetings + stats.breaks + stats.other;
  const totalWork = stats.work;

  // Create chart data from real stats
  const data = {
    labels: [
      'Deep Focus',
      'Meetings', 
      'Breaks',
      'Other'
    ],
    datasets: [{
      label: 'Time Distribution',
      data: [stats.focus, stats.meetings, stats.breaks, stats.other],
      backgroundColor: [
        'rgb(59, 130, 246)', // Blue-500
        'rgb(16, 185, 129)', // Emerald-500
        'rgb(245, 158, 11)', // Amber-500
        'rgb(139, 92, 246)'  // Violet-500
      ],
      borderColor: [
        'rgb(255, 255, 255)',
        'rgb(255, 255, 255)',
        'rgb(255, 255, 255)',
        'rgb(255, 255, 255)'
      ],
      borderWidth: 3,
      hoverOffset: 8,
      cutout: '40%'
    }]
  };

  // Calculate efficiency percentage
  const efficiency = totalTracked > 0 ? Math.round((stats.focus / totalTracked) * 100) : 0;

  // Show empty state if no data


  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Main Content - Chart on Right, Legend on Left */}
      <div className="flex-1 flex gap-6 items-center">
        {/* Legend - Left Side */}
        <div className="flex-1 space-y-3">
          {data.labels.map((label, index) => {
            const value = data.datasets[0].data[index];
            const hours = formatHours(value);
            const percentage = totalTracked > 0 ? Math.round((value / totalTracked) * 100) : 0;
            
            return (
              <div 
                key={label} 
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 hover:bg-gray-100/80 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full shadow-sm" 
                    style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
                  ></div>
                                     <span className="font-medium text-gray-900">{label}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{hours}h</div>
                  <div className="text-xs text-gray-500">{percentage}%</div>
                </div>
              </div>
            );
          })}
          
          {/* Summary Stats */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-blue-50/80 rounded-xl">
                <div className="text-lg font-bold text-blue-700">{formatDuration(totalWork)}</div>
                <div className="text-blue-600 text-xs font-medium">Total Work</div>
              </div>
              <div className="text-center p-3 bg-emerald-50/80 rounded-xl">
                <div className="text-lg font-bold text-emerald-700">{efficiency}%</div>
                <div className="text-emerald-600 text-xs font-medium">Focus Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pie Chart - Right Side */}
        <div className="relative w-[200px] h-[200px] flex-shrink-0">
          <Pie 
            data={data} 
            options={{ 
              responsive: true, 
              maintainAspectRatio: true,
              plugins: {
                legend: {
                  display: false
                },
                tooltip: {
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  titleColor: '#1f2937',
                  bodyColor: '#1f2937',
                  borderColor: '#e5e7eb',
                  borderWidth: 1,
                  cornerRadius: 12,
                  displayColors: true,
                  callbacks: {
                    label: (context) => {
                      const value = context.raw as number;
                      const hours = formatHours(value);
                      const percentage = totalTracked > 0 ? ((value / totalTracked) * 100).toFixed(0) : '0';
                      return `${context.label}: ${hours}h (${percentage}%)`;
                    }
                  }
                }
              },
              elements: {
                arc: {
                  borderRadius: 8
                }
              }
            }} 
          />
          {/* Center Label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{formatHours(stats.focus)}h</div>
              <div className="text-gray-500 text-xs font-medium">Focus</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="pt-4 border-t border-gray-100">
        <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg">
          View Detailed Report
        </button>
      </div>
    </div>
  );
}