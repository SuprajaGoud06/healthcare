import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const HealthCharts = ({ logs }) => {
  const data = {
    labels: logs.map((_, index) => `Log ${index + 1}`),
    datasets: [
      {
        label: 'Heart Rate (bpm)',
        data: logs.map((log) => log.heartRate),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        tension: 0.3,
      },
      {
        label: 'Sugar Level (mg/dL)',
        data: logs.map((log) => log.sugarLevel),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Vitals Trend Analysis' },
    },
  };

  return (
    <div className="card">
      <Line options={options} data={data} />
    </div>
  );
};

export default HealthCharts;