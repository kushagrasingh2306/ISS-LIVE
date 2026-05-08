import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Gauge, Activity, Users } from 'lucide-react';

const ISSCard = ({ position, pathCount, speed, people }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card dark:glass-card-dark p-6 rounded-3xl space-y-6 h-full"
    >
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700/50 pb-4">
        <Activity className="text-blue-500" size={20} />
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">ISS Status</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <MapPin size={12} /> Latitude
          </div>
          <p className="text-xl font-bold tabular-nums text-slate-800 dark:text-slate-100">
            {parseFloat(position?.latitude || 0).toFixed(4)}
          </p>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <MapPin size={12} /> Longitude
          </div>
          <p className="text-xl font-bold tabular-nums text-slate-800 dark:text-slate-100">
            {parseFloat(position?.longitude || 0).toFixed(4)}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <Gauge size={12} /> Speed
          </div>
          <p className="text-xl font-bold text-blue-500 tabular-nums">
            {speed} <span className="text-[10px] font-normal text-slate-400">km/h</span>
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <Activity size={12} /> Nodes
          </div>
          <p className="text-xl font-bold tabular-nums text-slate-800 dark:text-slate-100">{pathCount}</p>
        </div>
      </div>

      {people && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <Users size={12} /> Crew Onboard
            </div>
            <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
              {people.number} Total
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {people.people?.slice(0, 6).map((person, i) => (
              <span key={i} className="text-[10px] bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 px-2 py-0.5 rounded-md text-slate-600 dark:text-slate-300">
                {person.name}
              </span>
            ))}
            {people.number > 6 && (
              <span className="text-[10px] text-slate-400 pl-1 font-medium">+{people.number - 6} more</span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ISSCard;