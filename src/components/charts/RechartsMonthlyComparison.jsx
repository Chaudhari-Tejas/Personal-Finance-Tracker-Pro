import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RechartsMonthlyComparison = ({ transactions }) => {
  const chartData = useMemo(() => {
    const getLast6Months = () => {
      const months = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({
          month: d.toLocaleDateString('en', { month: 'short' }),
          key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
        });
      }
      return months;
    };

    const months = getLast6Months();
    return months.map(({ month, key }) => {
      const monthTransactions = transactions.filter(t => t.date.startsWith(key));
      const income = monthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expense = monthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      return { 
        month, 
        Income: parseFloat(income.toFixed(2)), 
        Expense: parseFloat(expense.toFixed(2))
      };
    });
  }, [transactions]);

  if (chartData.length === 0 || chartData.every(d => d.Income === 0 && d.Expense === 0)) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Monthly Comparison</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transaction data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Monthly Comparison</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="month" 
            style={{ fontSize: '12px' }}
            stroke="#6b7280"
          />
          <YAxis 
            style={{ fontSize: '12px' }}
            stroke="#6b7280"
            tickFormatter={(value) => `₹${value.toFixed(0)}`}
          />
          <Tooltip 
            formatter={(value) => `₹${value.toFixed(2)}`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="Income" fill="#10b981" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RechartsMonthlyComparison;

