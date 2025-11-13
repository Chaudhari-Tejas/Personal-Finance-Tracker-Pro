import React from 'react';
import { Target } from 'lucide-react';
import { calculateBalance } from '../utils/calculations';

const SavingsGoalCard = ({ savingsGoal, onGoalChange, transactions }) => {
  const balance = calculateBalance(transactions);
  const savedAmount = balance > 0 ? balance : 0;
  const savingsProgress = savingsGoal > 0 ? (savedAmount / savingsGoal) * 100 : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Savings Goal</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl lg:text-3xl font-bold text-purple-600 dark:text-purple-400">
              ₹{savingsGoal.toFixed(0)}
            </p>
            <input
              type="number"
              value={savingsGoal}
              onChange={(e) => onGoalChange(parseFloat(e.target.value) || 0)}
              className="w-20 text-sm text-right border-b-2 border-gray-300 dark:border-gray-600 dark:bg-transparent dark:text-gray-200 focus:border-purple-500 dark:focus:border-purple-400 outline-none bg-transparent text-gray-700"
              min="0"
            />
          </div>
        </div>
        <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30">
          <Target className="text-purple-600 dark:text-purple-400" size={32} />
        </div>
      </div>
      
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(Math.max(savingsProgress, 0), 100)}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs">
        <span className="text-gray-600 dark:text-gray-400">
          {savingsProgress >= 0 ? savingsProgress.toFixed(1) : 0}% achieved
        </span>
        <span className="font-semibold text-gray-600 dark:text-gray-400">
          ₹{savedAmount.toFixed(2)} saved
        </span>
      </div>
    </div>
  );
};

export default SavingsGoalCard;

