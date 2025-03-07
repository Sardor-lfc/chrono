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
    label: 'My First Dataset',
    data: [300, 50, 100, 100],
    backgroundColor: [
      'rgb(255, 99, 132)',
      'rgb(54, 162, 235)',
      'rgb(255, 205, 86)',
	 'rgb(102, 102, 102)'
    ],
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
	return (
		<div className="w-[400px] h-[400px] p-6 bg-white rounded-lg shadow-lg flex flex-col justify-between">
			<div className="text-center">
				<h3 className="text-2xl font-bold text-gray-800">Focus Summary - Today</h3>
				<p className="text-lg text-gray-600">100% of your time was focused</p>
				<p className="text-lg text-green-600 font-semibold">Percent of Target: 100%</p>
			</div>

			<div className="w-[300px] h-[300px] mx-auto">
				<Pie data={config.data} options={{ responsive: true, maintainAspectRatio: true }} />
			</div>

			<div>
				<h4 className="text-xl font-bold text-gray-800 mb-2">Top Focus Categories</h4>
				<div className="grid grid-cols-2 gap-2">
					<div className="flex items-center justify-between px-3 py-1 bg-gray-50 rounded">
						<span className="text-gray-700">Focus:</span>
						<span className="font-semibold text-gray-900">100%</span>
					</div>
					<div className="flex items-center justify-between px-3 py-1 bg-gray-50 rounded">
						<span className="text-gray-700">Meetings:</span>
						<span className="font-semibold text-gray-900">50%</span>
					</div>
					<div className="flex items-center justify-between px-3 py-1 bg-gray-50 rounded">
						<span className="text-gray-700">Breaks:</span>
						<span className="font-semibold text-gray-900">100%</span>
					</div>
					<div className="flex items-center justify-between px-3 py-1 bg-gray-50 rounded">
						<span className="text-gray-700">Other:</span>
						<span className="font-semibold text-gray-900">100%</span>
					</div>
				</div>
			</div>
		</div>
	);
}