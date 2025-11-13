import React, { useState, useEffect } from 'react';
import { Settings, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const BudgetSettings = ({ budget, onBudgetChange, onCancel }) => {
  const [budgetValue, setBudgetValue] = useState(budget?.toString() || '');

  useEffect(() => {
    setBudgetValue(budget?.toString() || '');
  }, [budget]);

  const handleSave = () => {
    const value = parseFloat(budgetValue);
    if (isNaN(value) || value < 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    onBudgetChange(value);
    toast.success('Budget updated successfully!');
  };

  const handleCancelClick = () => {
    setBudgetValue(budget?.toString() || '');
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Set Monthly Budget</h3>
        <button
          onClick={handleCancelClick}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Budget Amount (₹)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={budgetValue}
            onChange={(e) => setBudgetValue(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition"
            placeholder="Enter monthly budget"
            autoFocus
          />
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
          >
            <Save size={18} />
            Save
          </button>
          <button
            onClick={handleCancelClick}
            className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetSettings;

