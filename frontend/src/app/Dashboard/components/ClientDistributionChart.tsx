"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { useData } from '@/contexts/DataProvider';
import { DailyStats } from '../types';
import { CHART_TITLES, MESSAGES, CHART_COLORS, CHART_CONFIG } from '../constants';
import { minutesToHours } from '../helpers';
import { getBarChartOptions } from './chartConfigs';
import { useTheme } from '@/contexts/ThemeContext';

interface ClientDistributionChartProps {
  dailyStats?: DailyStats;
}

// bar chart showing hours per client
const ClientDistributionChart = React.memo<ClientDistributionChartProps>(function ClientDistributionChart({ dailyStats }) {
  const [useFallback, setUseFallback] = useState(false);
  const { themeColors } = useTheme();

  // get client data from context instead of fetching again
  const { clients, clientsLoading: loading, clientsError } = useData();

  // if we dont have real client data, use the sample data instead
  useEffect(() => {
    if (clients && clients.length > 0) {
      setUseFallback(false);
    } else if (!loading) {
      setUseFallback(true);
    }
  }, [clients, loading]);

  // build the chart data depending on whether we have real data or not
  const chartData = useMemo(() => {
    if (useFallback && dailyStats) {
      return {
        labels: Object.keys(dailyStats.clientStats),
        datasets: [
          {
            label: 'Hours by Client',
            data: Object.values(dailyStats.clientStats).map(minutesToHours),
            backgroundColor: CHART_COLORS.BACKGROUNDS.slice(0, 4),
            borderColor: CHART_COLORS.BORDERS.slice(0, 4),
            borderWidth: CHART_CONFIG.BORDER_WIDTH,
            borderRadius: CHART_CONFIG.BORDER_RADIUS,
          },
        ],
      };
    }

    return {
      labels: clients.map((client) => client.clientName),
      datasets: [
        {
          label: 'Max Hours by Client',
          data: clients.map((client) => client.maxHours || 0),
          backgroundColor: CHART_COLORS.BACKGROUNDS,
          borderColor: CHART_COLORS.BORDERS,
          borderWidth: CHART_CONFIG.BORDER_WIDTH,
          borderRadius: CHART_CONFIG.BORDER_RADIUS,
        },
      ],
    };
  }, [useFallback, dailyStats, clients]);

  // tooltip callback changes depending on data source (real vs fallback)
  const chartOptions = useMemo(
    () =>
      getBarChartOptions({
        label: (context: any) => {
          const suffix = useFallback ? 'h' : 'h max';
          return `${context.label}: ${context.raw}${suffix}`;
        },
      }),
    [useFallback]
  );

  if (loading) {
    return (
      <ChartCard title={CHART_TITLES.CLIENT_DISTRIBUTION}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: themeColors.secondary }}>{MESSAGES.LOADING_CLIENT}</div>
        </div>
      </ChartCard>
    );
  }

  if (clientsError && !useFallback) {
    return (
      <ChartCard title={CHART_TITLES.CLIENT_DISTRIBUTION}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: '#EF4444' }}>{clientsError}</div>
        </div>
      </ChartCard>
    );
  }

  if (clients.length === 0 && !useFallback) {
    return (
      <ChartCard title={CHART_TITLES.CLIENT_DISTRIBUTION}>
        <div className="flex items-center justify-center h-64">
          <div style={{ color: themeColors.secondary }}>{MESSAGES.NO_CLIENT_DATA}</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title={CHART_TITLES.CLIENT_DISTRIBUTION}>
      <Bar data={chartData} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { display: false } } }} />
    </ChartCard>
  );
});

export default ClientDistributionChart; 