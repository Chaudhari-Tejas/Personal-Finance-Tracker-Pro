import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Lightbulb, Target } from 'lucide-react';
import { calculateTotalIncome, calculateTotalExpense, calculateBalance, getExpensesByCategory } from '../utils/calculations';

const FinancialInsights = ({ transactions, budget }) => {
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpense = calculateTotalExpense(transactions);
  const balance = calculateBalance(transactions);
  const expensesByCategory = getExpensesByCategory(transactions);
  
  const insights = [];
  
  // Spending rate insight
  if (totalIncome > 0) {
    const spendingRate = (totalExpense / totalIncome) * 100;
    if (spendingRate > 90) {
      insights.push({
        type: 'warning',
        icon: AlertCircle,
        title: 'High Spending Rate',
        message: `You're spending ${spendingRate.toFixed(1)}% of your income. Consider reducing expenses.`,
        color: 'text-yellow-600 dark:text-yellow-400'
      });
    } else if (spendingRate < 50) {
      insights.push({
        type: 'success',
        icon: TrendingUp,
        title: 'Great Savings Rate',
        message: `You're saving ${(100 - spendingRate).toFixed(1)}% of your income. Keep it up!`,
        color: 'text-green-600 dark:text-green-400'
      });
    }
  }
  
  // Budget insight
  if (budget && budget > 0) {
    const budgetUsage = (totalExpense / budget) * 100;
    if (budgetUsage > 100) {
      insights.push({
        type: 'error',
        icon: AlertCircle,
        title: 'Over Budget',
        message: `You've exceeded your budget by ${((totalExpense - budget) / budget * 100).toFixed(1)}%.`,
        color: 'text-red-600 dark:text-red-400'
      });
    } else if (budgetUsage > 80) {
      insights.push({
        type: 'warning',
        icon: AlertCircle,
        title: 'Near Budget Limit',
        message: `You've used ${budgetUsage.toFixed(1)}% of your budget. Be cautious with spending.`,
        color: 'text-yellow-600 dark:text-yellow-400'
      });
    }
  }
  
  // Top spending category
  if (Object.keys(expensesByCategory).length > 0) {
    const topCategory = Object.entries(expensesByCategory)
      .sort(([, a], [, b]) => b - a)[0];
    insights.push({
      type: 'info',
      icon: Target,
      title: 'Top Spending Category',
      message: `${topCategory[0]} accounts for ₹${topCategory[1].toFixed(2)} of your expenses.`,
      color: 'text-blue-600 dark:text-blue-400'
    });
  }
  
  // Balance insight
  if (balance < 0) {
    insights.push({
      type: 'error',
      icon: TrendingDown,
      title: 'Negative Balance',
      message: 'Your expenses exceed your income. Review your spending habits.',
      color: 'text-red-600 dark:text-red-400'
    });
  }
  
  if (insights.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <Lightbulb className="text-yellow-500" size={24} />
          Financial Insights
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-4">
          Add more transactions to get personalized insights!
        </p>
      </div>
    );
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
        <Lightbulb className="text-yellow-500" size={24} />
        Financial Insights
      </h2>
      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border-l-4"
              style={{ borderLeftColor: insight.color.replace('text-', '').split('-')[1] === 'yellow' ? '#eab308' : 
                insight.color.replace('text-', '').split('-')[1] === 'green' ? '#10b981' :
                insight.color.replace('text-', '').split('-')[1] === 'red' ? '#ef4444' : '#3b82f6' }}
            >
              <Icon className={`${insight.color} flex-shrink-0 mt-0.5`} size={20} />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-1">
                  {insight.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {insight.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FinancialInsights;

