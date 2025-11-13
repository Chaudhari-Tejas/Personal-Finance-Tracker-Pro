import React from 'react';
import { TrendingUp, TrendingDown, Edit2, Trash2 } from 'lucide-react';

const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const isIncome = transaction.type === 'income';

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition bg-white dark:bg-gray-700">
      <div className="flex items-center gap-4 flex-1">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
          isIncome ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
        }`}>
          {isIncome ? (
            <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
          ) : (
            <TrendingDown className="text-red-600 dark:text-red-400" size={24} />
          )}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-800 dark:text-gray-200">{transaction.category}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.description || 'No description'}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{transaction.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <p className={`text-lg font-bold ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {isIncome ? '+' : '-'}₹{transaction.amount.toFixed(2)}
        </p>
        <button
          onClick={() => onEdit(transaction)}
          className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition"
          aria-label="Edit transaction"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(transaction.id)}
          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
          aria-label="Delete transaction"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;

