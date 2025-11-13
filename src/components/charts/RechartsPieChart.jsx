import React from 'react';
import { PieChart as RePieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getExpensesByCategory } from '../../utils/calculations';

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#6366f1', '#14b8a6'];

const RechartsPieChart = ({ transactions }) => {
  const expensesByCategory = getExpensesByCategory(transactions);

  if (Object.keys(expensesByCategory).length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Category Distribution</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No expense data available</p>
      </div>
    );
  }

  const chartData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2))
  }));

  const renderLabel = ({ name, percent }) => {
    return `${name}: ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Category Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <RePieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `₹${value.toFixed(2)}`}
            contentStyle={{
              backgroundColor: 'var(--tw-bg-opacity)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RechartsPieChart;

