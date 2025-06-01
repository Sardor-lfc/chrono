"use client";

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// <block:setup:1>
const data = {
  labels: [
    'Focus',
    'Meetings',
	'Breaks',
	'Other'
  ],
  datasets: [{
    label: 'Time Distribution',
    data: [300, 50, 100, 100],
    backgroundColor: [
      'hsl(346, 84%, 61%)', // primary/red
      'hsl(217, 91%, 60%)', // blue
      'hsl(47, 96%, 67%)',  // yellow
      'hsl(215, 16%, 47%)'  // gray
    ],
    borderColor: [
      'hsl(0, 0%, 100%)',
      'hsl(0, 0%, 100%)',
      'hsl(0, 0%, 100%)',
      'hsl(0, 0%, 100%)'
    ],
    borderWidth: 1,
    hoverOffset: 4
  }]
};
// </block:setup>

// <block:config:0>
const config = {
  type: 'pie',
  data: data,
};
// </block:config>

export default function PieChart() {
	// Calculate total for percentages
	const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);
	
	return (
		<div className="h-full flex flex-col p-5 space-y-4">
			<div className="space-y-1.5">
				<h3 className="text-2xl font-semibold tracking-tight">Focus Summary</h3>
				<p className="text-sm text-muted-foreground">Today's productivity breakdown</p>
			</div>

			<div className="flex-grow flex items-center justify-center my-2">
				<div className="w-full max-w-[250px]">
					<Pie 
						data={data} 
						options={{ 
							responsive: true, 
							maintainAspectRatio: true,
							plugins: {
								legend: {
									position: 'bottom',
									labels: {
										boxWidth: 12,
										padding: 12,
										font: {
											size: 11
										}
									}
								},
								tooltip: {
									callbacks: {
										label: (context) => {
											const value = context.raw as number;
											const percentage = ((value / total) * 100).toFixed(0);
											return `${context.label}: ${percentage}%`;
										}
									}
								}
							}
						}} 
					/>
				</div>
			</div>

			<div className="space-y-3 mt-auto">
				<h4 className="text-sm font-medium border-b pb-1">Time Distribution</h4>
				<div className="grid grid-cols-2 gap-2">
					{data.labels.map((label, index) => (
						<div 
							key={label} 
							className="flex items-center justify-between p-2 rounded-md bg-muted/50"
						>
							<div className="flex items-center gap-2">
								<div 
									className="w-3 h-3 rounded-full" 
									style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
								></div>
								<span className="text-sm font-medium">{label}</span>
							</div>
							<span className="text-sm text-muted-foreground">
								{Math.round((data.datasets[0].data[index] / total) * 100)}%
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}