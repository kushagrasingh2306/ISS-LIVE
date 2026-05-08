import React from 'react';
import { NavLink } from 'react-router-dom';
import { Rocket, Newspaper, Orbit } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { name: 'Telemetry', path: '/', icon: <Orbit size={20} /> },
    { name: 'Intelligence', path: '/news', icon: <Newspaper size={20} /> },
  ];

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 h-screen fixed left-0 top-0 border-r border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl z-40 hidden md:flex flex-col"
    >
      <div className="p-6 flex items-center gap-3">
        <Rocket className="text-blue-500" size={28} />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">
          OrbitalScope
        </h1>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-6 text-xs text-slate-400 dark:text-slate-500 text-center">
        OrbitalScope © {new Date().getFullYear()}
      </div>
    </motion.aside>
  );
};

export default Sidebar;
