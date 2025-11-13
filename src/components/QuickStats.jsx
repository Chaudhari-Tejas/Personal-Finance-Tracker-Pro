import React from 'react';
import { Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { 
  calculateThisMonthIncome, 
  calculateThisMonthExpense,
  getThisMonthTransactions 
} from '../utils/calculations';

const QuickStats = ({ transactions }) => {
  const thisMonthIncome = calculateThisMonthIncome(transactions);
  const thisMonthExpense = calculateThisMonthExpense(transactions);
  const thisMonthTransactions = getThisMonthTransactions(transactions);
  const thisMonthBalance = thisMonthIncome - thisMonthExpense;
  
  const avgTransaction = thisMonthTransactions.length > 0
    ? (thisMonthExpense / thisMonthTransactions.filter(t => t.type === 'expense').length).toFixed(2)
    : 0;
  
  const stats = [
    {
      label: 'This Month Income',
      value: `₹${thisMonthIncome.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      label: 'This Month Expenses',
      value: `₹${thisMonthExpense.toFixed(2)}`,
      icon: TrendingDown,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30'
    },
    {
      label: 'This Month Balance',
      value: `₹${thisMonthBalance.toFixed(2)}`,
      icon: DollarSign,
      color: thisMonthBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
      bgColor: thisMonthBalance >= 0 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
    },
    {
      label: 'Avg Transaction',
      value: `₹${avgTransaction}`,
      icon: Calendar,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    }
  ];
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Quick Stats</h2>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-4 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={stat.color} size={20} />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
              <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickStats;

