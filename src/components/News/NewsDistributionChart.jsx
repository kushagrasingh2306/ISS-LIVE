import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';

const NewsDistributionChart = ({ articles, onFilterSource, selectedSource }) => {
  const sourceCounts = articles.reduce((acc, article) => {
    const name = article.source?.name || 'Unknown';
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(sourceCounts),
    datasets: [
      {
        data: Object.values(sourceCounts),
        backgroundColor: [
          '#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#06b6d4', '#6366f1'
        ],
        borderWidth: 0,
        hoverOffset: 12,
        cutout: '75%',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94a6b8',
          padding: 20,
          font: { size: 10, weight: 'bold' },
          usePointStyle: true,
          pointStyle: 'circle'
        },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleFont: { size: 12 },
        bodyFont: { size: 11 },
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)'
      }
    },
    onClick: (evt, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const source = Object.keys(sourceCounts)[index];
        onFilterSource(source === selectedSource ? null : source);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card dark:glass-card-dark p-6 rounded-3xl h-full flex flex-col min-h-[400px]"
    >
      <div className="flex items-center justify-between mb-8">
        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Source Breakdown</h4>
        {selectedSource && (
          <button 
            onClick={() => onFilterSource(null)}
            className="text-[10px] font-bold text-blue-500 hover:text-blue-400 transition-colors"
          >
            Clear Filter
          </button>
        )}
      </div>
      <div className="flex-1 w-full relative">
        <Doughnut data={data} options={options} />
        {selectedSource && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-12">
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Filtering</p>
              <p className="text-xs font-bold text-blue-500 truncate max-w-[100px]">{selectedSource}</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default NewsDistributionChart;
