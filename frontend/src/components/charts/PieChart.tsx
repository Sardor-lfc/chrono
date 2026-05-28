"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { DailyStats, formatHours, formatDuration } from './pieChartUtils';
import { usePieChartData } from './usePieChartData';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  dailyStats?: DailyStats;
}

export default function PieChart({ dailyStats }: PieChartProps) {
  const { loading, error, chartData, totalTracked, focusTime, efficiency } = usePieChartData(dailyStats);

  if (loading) {
    return (
      <div className="h-full flex flex-col space-y-6">
        <div className="flex-1 flex gap-6 items-center">
          <div className="flex-1 space-y-3">
            <div className="text-center p-8">
              <div className="text-gray-500">Loading activity data...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !dailyStats) {
    return (
      <div className="h-full flex flex-col space-y-6">
        <div className="flex-1 flex gap-6 items-center">
          <div className="flex-1 space-y-3">
            <div className="text-center p-8">
              <div className="text-red-500">{error}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex-1 flex gap-6 items-center">
        <div className="flex-1 space-y-3">
          {chartData.labels.map((label: string, index: number) => {
            const value = chartData.datasets[0].data[index] as number;
            const hours = formatHours(value);
            const percentage = totalTracked > 0 ? Math.round((value / totalTracked) * 100) : 0;

            if (label === 'No Data') {
              return (
                <div key={label} className="text-center p-4 text-gray-500">
                  No time tracked yet. Start tracking to see your distribution.
                </div>
              );
            }

            return (
              <div
                key={label}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 hover:bg-gray-100/80 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: (chartData.datasets[0].backgroundColor as string[])[index] }}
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

          {totalTracked > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-blue-50/80 rounded-xl">
                  <div className="text-lg font-bold text-blue-700">{formatDuration(totalTracked)}</div>
                  <div className="text-blue-600 text-xs font-medium">Total Tracked</div>
                </div>
                <div className="text-center p-3 bg-emerald-50/80 rounded-xl">
                  <div className="text-lg font-bold text-emerald-700">{efficiency}%</div>
                  <div className="text-emerald-600 text-xs font-medium">Focus Rate</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="relative w-[200px] h-[200px] flex-shrink-0">
          <Pie
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: true,
              cutout: '40%',
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#fffffff2',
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
                arc: { borderRadius: 8 }
              }
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{formatHours(focusTime)}h</div>
              <div className="text-gray-500 text-xs font-medium">Focus</div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('openPDFReports'))}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View Detailed Report
        </button>
      </div>
    </div>
  );
}
