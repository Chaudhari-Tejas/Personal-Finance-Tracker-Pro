import React from 'react';
import Chart from 'react-apexcharts';
import { getIncomeByCategory, calculateTotalIncome } from '../../utils/calculations';

const IncomeChart = ({ transactions }) => {
  const incomeByCategory = getIncomeByCategory(transactions);
  const totalIncome = calculateTotalIncome(transactions);

  if (Object.keys(incomeByCategory).length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Income Breakdown</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No income data available</p>
      </div>
    );
  }

  const categories = Object.keys(incomeByCategory);
  const amounts = Object.values(incomeByCategory);

  const chartOptions = {
    chart: {
      type: 'donut',
      toolbar: {
        show: true
      }
    },
    labels: categories,
    colors: [
      '#10b981', '#059669', '#047857', '#065f46'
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
              label: 'Total Income',
              fontSize: '16px',
              fontWeight: 600,
              formatter: () => `₹${totalIncome.toFixed(2)}`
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
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Income Breakdown</h2>
      <Chart
        options={chartOptions}
        series={series}
        type="donut"
        height={350}
      />
    </div>
  );
};

export default IncomeChart;

