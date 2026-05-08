import React from 'react';
import { Line } from "react-chartjs-2";
import { motion } from 'framer-motion';
import "../utils/chartSetup";

const SpeedChart = ({ speedHistory }) => {
  const data = {
    labels: speedHistory.map((item) => item.time),
    datasets: [
      {
        label: "Speed (km/h)",
        data: speedHistory.map((item) => item.speed),
        fill: true,
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderColor: "#3b82f6",
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#1e293b',
        titleColor: '#cbd5e1',
        bodyColor: '#fff',
        padding: 10,
        borderRadius: 8,
      }
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    scales: {
      x: { display: false },
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.1)', drawBorder: false },
        ticks: { 
          color: '#94a6b8', 
          font: { size: 10, weight: 'bold' },
          callback: (value) => `${value} km/h`
        }
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card dark:glass-card-dark p-6 rounded-3xl h-full flex flex-col"
    >
      <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-6">Velocity History</h4>
      <div className="flex-1 w-full min-h-[220px]">
        <Line data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default SpeedChart;