import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <header className="text-center mb-8 sm:mb-12 relative">
      <div className="absolute top-0 right-0">
        <ThemeToggle />
      </div>
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="text-6xl sm:text-7xl lg:text-8xl">💰</div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-gray-100 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
          Finance Tracker Pro
        </h1>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Track, Analyze & Achieve Your Financial Goals</p>
    </header>
  );
};

export default Header;

