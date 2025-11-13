import React from 'react';
import Chart from 'react-apexcharts';
import { getExpensesByCategory, calculateTotalExpense } from '../../utils/calculations';

const ExpenseChart = ({ transactions }) => {
  const expensesByCategory = getExpensesByCategory(transactions);
  const totalExpense = calculateTotalExpense(transactions);

  if (Object.keys(expensesByCategory).length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Expense Breakdown</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No expense data available</p>
      </div>
    );
  }

  const categories = Object.keys(expensesByCategory);
  const amounts = Object.values(expensesByCategory);

  const chartOptions = {
    chart: {
      type: 'donut',
      toolbar: {
        show: true
      }
    },
    labels: categories,
    colors: [
      '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
      '#fb923c', '#fbbf24', '#84cc16', '#10b981'
    ],
    legend: {
      position: 'bottom',
      fontSize: '14px',
      fontFamily: 'inherit',
      fontWeight: 500
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val.toFixed(1)}%`
    },
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '16px',
              fontWeight: 600
            },
            value: {
              show: true,
              fontSize: '20px',
              fontWeight: 700,
              formatter: (val) => `₹${val.toFixed(2)}`
            },
            total: {
              show: true,
              label: 'Total Expenses',
              fontSize: '16px',
              fontWeight: 600,
              formatter: () => `₹${totalExpense.toFixed(2)}`
            }
          }
        }
      }
    },
    tooltip: {
      y: {
        formatter: (val) => `₹${val.toFixed(2)}`
      }
    },
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 300
        },
        legend: {
          position: 'bottom'
        }
      }
    }]
  };

  const series = amounts;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Expense Breakdown</h2>
      <Chart
        options={chartOptions}
        series={series}
        type="donut"
        height={350}
      />
    </div>
  );
};

export default ExpenseChart;

