"use client";

import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartCard from './ChartCard';
import { fetchClients } from '@/lib/api/clients/clientsApi';
import { ClientEntryDTO } from '@/lib/api/shared/types';
import { DailyStats } from '../types';

interface ClientDistributionChartProps {
  dailyStats?: DailyStats; // Made optional since we're using client data instead
}

const ClientDistributionChart = React.memo<ClientDistributionChartProps>(function ClientDistributionChart({ dailyStats }) {
  const [clients, setClients] = useState<ClientEntryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const loadClients = async () => {
      try {
        setLoading(true);
        const clientData = await fetchClients();
        if (clientData && clientData.length > 0) {
          setClients(clientData);
          setUseFallback(false);
        } else {
          setUseFallback(true);
        }
      } catch (err) {
        console.error('Error loading clients:', err);
        setError('Failed to load client data');
        setUseFallback(true);
      } finally {
        setLoading(false);
      }
    };

    loadClients();
  }, []);


  const chartData = React.useMemo(() => useFallback && dailyStats ? {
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
  } : {
    labels: clients.map(client => client.clientName),
    datasets: [{
      label: 'Max Hours by Client',
      data: clients.map(client => client.maxHours || 0),
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(14, 165, 233, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(34, 197, 94, 0.8)'
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(16, 185, 129)',
        'rgb(245, 158, 11)',
        'rgb(139, 92, 246)',
        'rgb(239, 68, 68)',
        'rgb(14, 165, 233)',
        'rgb(168, 85, 247)',
        'rgb(34, 197, 94)'
      ],
      borderWidth: 1,
      borderRadius: 6
    }]
  }, [useFallback, dailyStats, clients]);

  if (loading) {
    return (
      <ChartCard title="Client Distribution">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading client data...</div>
        </div>
      </ChartCard>
    );
  }

  if (error && !useFallback) {
    return (
      <ChartCard title="Client Distribution">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">{error}</div>
        </div>
      </ChartCard>
    );
  }

  if (clients.length === 0 && !useFallback) {
    return (
      <ChartCard title="Client Distribution">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">No client data available</div>
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard title="Client Distribution">
      <Bar 
        data={chartData}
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
                  const suffix = useFallback ? 'h' : 'h max';
                  return `${context.label}: ${context.raw}${suffix}`;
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
})

export default ClientDistributionChart 