"use client"

import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { WellnessTrend } from '../../types'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

interface TrendChartProps {
  trends: WellnessTrend[]
  scoreColor: string
}

export default function TrendChart({ trends, scoreColor }: TrendChartProps) {
  const { themeColors } = useTheme()

  const chartData = {
    labels: trends.map(t => {
      const date = new Date(t.date)
      return `${date.getMonth() + 1}/${date.getDate()}`
    }),
    datasets: [
      {
        label: 'Wellness Score',
        data: trends.map(t => t.score),
        borderColor: scoreColor,
        backgroundColor: `${scoreColor}20`,
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: themeColors.background,
        titleColor: getTextColor(themeColors.background),
        bodyColor: getSubtextColor(themeColors.background),
        borderColor: `${themeColors.secondary}30`,
        borderWidth: 1
      }
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        grid: { color: `${themeColors.secondary}15` },
        ticks: { color: getSubtextColor(themeColors.background) }
      },
      x: {
        grid: { display: false },
        ticks: { color: getSubtextColor(themeColors.background) }
      }
    }
  }

  return (
    <div
      className="rounded-xl p-5"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${themeColors.secondary}30`
      }}
    >
      <h3
        className="font-semibold mb-4"
        style={{ color: getTextColor(themeColors.background) }}
      >
        14-Day Wellness Trend
      </h3>
      <div className="h-48">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  )
}
