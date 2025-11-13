import React from 'react';
import { Target, AlertCircle, CheckCircle, Settings } from 'lucide-react';
import { calculateTotalExpense } from '../utils/calculations';

const BudgetCard = ({ budget, transactions, onSetBudgetClick }) => {
  const totalExpense = calculateTotalExpense(transactions);
  const remaining = budget - totalExpense;
  const percentage = budget > 0 ? (totalExpense / budget) * 100 : 0;
  const isOverBudget = remaining < 0;
  const isNearBudget = percentage >= 80 && percentage < 100;

  if (!budget || budget === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Target className="text-purple-600 dark:text-purple-400" size={24} />
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Monthly Budget</h3>
          </div>
          {onSetBudgetClick && (
            <button
              onClick={onSetBudgetClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm rounded-lg hover:shadow-md transition-all duration-300 font-medium"
            >
              <Settings size={14} />
              Set Budget
            </button>
          )}
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">No budget set</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Target className="text-purple-600 dark:text-purple-400" size={24} />
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Monthly Budget</h3>
        </div>
        <div className="flex items-center gap-3">
          {isOverBudget ? (
            <AlertCircle className="text-red-500" size={20} />
          ) : percentage >= 80 ? (
            <AlertCircle className="text-yellow-500" size={20} />
          ) : (
            <CheckCircle className="text-green-500" size={20} />
          )}
          {onSetBudgetClick && (
            <button
              onClick={onSetBudgetClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm rounded-lg hover:shadow-md transition-all duration-300 font-medium"
            >
              <Settings size={14} />
              Set Budget
            </button>
          )}
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Budget</span>
          <span className="font-semibold text-gray-800 dark:text-gray-200">₹{budget.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Spent</span>
          <span className={`font-semibold ${isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-200'}`}>
            ₹{totalExpense.toFixed(2)}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Remaining</span>
          <span className={`font-semibold ${isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
            ₹{Math.abs(remaining).toFixed(2)} {isOverBudget ? 'over' : 'left'}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${
              isOverBudget
                ? 'bg-red-500'
                : percentage >= 80
                ? 'bg-yellow-500'
                : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          {percentage.toFixed(1)}% of budget used
        </p>
      </div>
    </div>
  );
};

export default BudgetCard;

