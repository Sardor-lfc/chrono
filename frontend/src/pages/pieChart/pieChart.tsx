"use client";

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// Enhanced data with modern color palette
const data = {
  labels: [
    'Deep Focus',
    'Meetings',
    'Breaks',
    'Other'
  ],
  datasets: [{
    label: 'Time Distribution',
    data: [300, 50, 100, 100],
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

export default function PieChart() {
  // Calculate total for percentages
  const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);
  
  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="text-2xl font-bold text-blue-700">9.2h</div>
          <div className="text-blue-600 text-sm font-medium">Total Time</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
          <div className="text-2xl font-bold text-emerald-700">85%</div>
          <div className="text-emerald-600 text-sm font-medium">Efficiency</div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="relative w-full max-w-[280px] aspect-square">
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
                      const hours = (value / 60).toFixed(1);
                      const percentage = ((value / total) * 100).toFixed(0);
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
              <div className="text-3xl font-bold text-gray-900">5.0h</div>
              <div className="text-gray-500 text-sm font-medium">Focus Time</div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full space-y-3">
          {data.labels.map((label, index) => {
            const value = data.datasets[0].data[index];
            const hours = (value / 60).toFixed(1);
            const percentage = Math.round((value / total) * 100);
            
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