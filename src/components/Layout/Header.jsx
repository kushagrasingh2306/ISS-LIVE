import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 w-full fixed top-0 md:pl-64 right-0 z-30 flex items-center justify-between px-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800"
    >
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-600 dark:text-slate-300">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300 hidden sm:inline">System Online</span>
        </div>
      </div>
      
      <button 
        onClick={toggleTheme}
        className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </motion.header>
  );
};

export default Header;
