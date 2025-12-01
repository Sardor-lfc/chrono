import { ChartOptions } from 'chart.js';
import { TOOLTIP_CONFIG, GRID_CONFIG } from '../constants';
import { formatHoursLabel } from '../helpers';

// tooltip config that all charts use
export const getTooltipConfig = () => TOOLTIP_CONFIG;

// shared options for bar charts - keeps them all looking the same
export function getBarChartOptions(customCallbacks?: any): ChartOptions<'bar'> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        ...TOOLTIP_CONFIG,
        callbacks: customCallbacks,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: GRID_CONFIG.color,
        },
        ticks: {
          callback: function (value) {
            return formatHoursLabel(value);
          },
        },
      },
      x: {
        grid: {
          display: GRID_CONFIG.xAxisDisplay,
        },
      },
    },
  };
}

// shared options for line charts
export function getLineChartOptions(): ChartOptions<'line'> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: TOOLTIP_CONFIG,
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: GRID_CONFIG.color,
        },
        ticks: {
          callback: function (value) {
            return formatHoursLabel(value);
          },
        },
      },
      x: {
        grid: {
          display: GRID_CONFIG.xAxisDisplay,
        },
      },
    },
  };
}
