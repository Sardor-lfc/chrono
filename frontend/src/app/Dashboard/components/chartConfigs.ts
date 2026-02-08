import { ChartOptions } from 'chart.js';
import { TOOLTIP_CONFIG, GRID_CONFIG } from '../constants';
import { formatHoursLabel } from '../helpers';

export const getTooltipConfig = () => TOOLTIP_CONFIG;

const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 640;

// shared options for bar charts
export function getBarChartOptions(customCallbacks?: any): ChartOptions<'bar'> {
  const mobile = isMobile();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          padding: mobile ? 10 : 20,
          usePointStyle: true,
          font: { size: mobile ? 11 : 12 },
          boxWidth: mobile ? 8 : 40,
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
        grid: { color: GRID_CONFIG.color },
        ticks: {
          callback: function (value) {
            return formatHoursLabel(value);
          },
          font: { size: mobile ? 10 : 12 },
          maxTicksLimit: mobile ? 5 : 8,
        },
      },
      x: {
        grid: { display: GRID_CONFIG.xAxisDisplay },
        ticks: {
          font: { size: mobile ? 10 : 12 },
          maxRotation: mobile ? 45 : 0,
        },
      },
    },
  };
}

// shared options for line charts
export function getLineChartOptions(): ChartOptions<'line'> {
  const mobile = isMobile();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          padding: mobile ? 10 : 20,
          usePointStyle: true,
          font: { size: mobile ? 11 : 12 },
          boxWidth: mobile ? 8 : 40,
        },
      },
      tooltip: TOOLTIP_CONFIG,
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: GRID_CONFIG.color },
        ticks: {
          callback: function (value) {
            return formatHoursLabel(value);
          },
          font: { size: mobile ? 10 : 12 },
          maxTicksLimit: mobile ? 5 : 8,
        },
      },
      x: {
        grid: { display: GRID_CONFIG.xAxisDisplay },
        ticks: {
          font: { size: mobile ? 10 : 12 },
        },
      },
    },
  };
}
