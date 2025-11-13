import React from 'react';

const CategoryBreakdown = ({ expensesByCategory, totalExpense }) => {
  if (Object.keys(expensesByCategory).length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
        <span className="text-indigo-600 dark:text-indigo-400">📊</span>
        Expense by Category
      </h2>
      <div className="space-y-3">
        {Object.entries(expensesByCategory)
          .sort(([, a], [, b]) => b - a)
          .map(([category, amount]) => {
            const percentage = totalExpense > 0 ? (amount / totalExpense) * 100 : 0;
            return (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">{category}</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">₹{amount.toFixed(2)}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{percentage.toFixed(1)}%</p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CategoryBreakdown;

