
import React from 'react';
import { Bell, UserCircle, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="h-16 fixed top-0 right-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 z-50 flex items-center justify-between px-8 transition-colors">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white shadow-lg">
          <i className="fa-solid fa-graduation-cap text-lg"></i>
        </div>
        <span className="text-xl font-bold text-gray-800 dark:text-white tracking-tight">
          Ace<span className="text-blue-600 dark:text-blue-400">Grade9</span>
        </span>
      </div>

      <div className="flex items-center space-x-6">
        {/* Dark Mode Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {isDark ? (
            <Sun className="w-6 h-6 text-yellow-500" />
          ) : (
            <Moon className="w-6 h-6 text-blue-600" />
          )}
        </motion.button>

        <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-bold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Học sinh Lớp 9</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Level 12 • 450 XP</p>
          </div>
          <UserCircle className="w-10 h-10 text-gray-300 dark:text-gray-600 group-hover:text-blue-400 transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;
