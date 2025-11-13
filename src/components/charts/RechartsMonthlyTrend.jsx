import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart3 } from 'lucide-react';

const RechartsMonthlyTrend = ({ transactions }) => {
  const chartData = useMemo(() => {
    const getLast6Months = () => {
      const months = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({
          month: d.toLocaleDateString('en', { month: 'short', year: 'numeric' }),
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
        Expense: parseFloat(expense.toFixed(2)), 
        Savings: parseFloat((income - expense).toFixed(2))
      };
    });
  }, [transactions]);

  if (chartData.length === 0 || chartData.every(d => d.Income === 0 && d.Expense === 0)) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={24} />
          6-Month Trend
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transaction data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
        <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={24} />
        6-Month Trend
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
          <Line 
            type="monotone" 
            dataKey="Income" 
            stroke="#10b981" 
            strokeWidth={3}
            dot={{ fill: '#10b981', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="Expense" 
            stroke="#ef4444" 
            strokeWidth={3}
            dot={{ fill: '#ef4444', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="Savings" 
            stroke="#8b5cf6" 
            strokeWidth={3}
            dot={{ fill: '#8b5cf6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RechartsMonthlyTrend;

