import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { BarChart3 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// The chart sits on a navy screen in both themes, so its colors never change.
const LABEL_COLOR = 'rgba(232, 234, 240, 0.8)';
const GRID_COLOR = 'rgba(232, 234, 240, 0.1)';

export default function WeeklyAnalytics({ weeklyData }) {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Coding Hours',
        data: weeklyData,
        backgroundColor: '#00e5ff',
        borderRadius: 6,
        maxBarThickness: 24,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#161e40',
        titleColor: '#e8eaf0',
        bodyColor: '#e8eaf0',
        borderColor: GRID_COLOR,
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: LABEL_COLOR,
        },
      },
      y: {
        grid: {
          color: GRID_COLOR,
        },
        ticks: {
          color: LABEL_COLOR,
        },
        beginAtZero: true,
        max: 12,
      },
    },
  };

  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-ink" aria-hidden="true" />
          <h3 className="font-semibold text-ink">Weekly Time Analytics</h3>
        </div>
        <span className="text-xs text-ink-soft">Mon - Sun</span>
      </div>

      <div className="neu-screen min-h-64 w-full flex-1 rounded-2xl p-4">
        <div className="relative h-full min-h-56">
          <div className="absolute inset-0">
            <Bar data={data} options={options} />
          </div>
        </div>
      </div>
    </div>
  );
}
