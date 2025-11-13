import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';

const TransactionTrendChart = ({ transactions }) => {
  const chartData = useMemo(() => {
    // Group transactions by date
    const groupedByDate = transactions.reduce((acc, transaction) => {
      const date = transaction.date;
      if (!acc[date]) {
        acc[date] = { income: 0, expense: 0 };
      }
      if (transaction.type === 'income') {
        acc[date].income += transaction.amount;
      } else {
        acc[date].expense += transaction.amount;
      }
      return acc;
    }, {});

    // Sort dates and prepare data
    const sortedDates = Object.keys(groupedByDate).sort();
    const incomeData = sortedDates.map(date => groupedByDate[date].income);
    const expenseData = sortedDates.map(date => groupedByDate[date].expense);

    return {
      dates: sortedDates,
      income: incomeData,
      expense: expenseData
    };
  }, [transactions]);

  if (chartData.dates.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Transaction Trends</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transaction data available</p>
      </div>
    );
  }

  const chartOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: true
      },
      zoom: {
        enabled: true
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 2
    },
    xaxis: {
      categories: chartData.dates,
      labels: {
        format: 'MMM dd',
        rotate: -45,
        rotateAlways: false
      }
    },
    yaxis: {
      labels: {
        formatter: (val) => `₹${val.toFixed(0)}`
      }
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100]
      }
    },
    colors: ['#10b981', '#ef4444'],
    legend: {
      position: 'top',
      horizontalAlign: 'right'
    },
    tooltip: {
      y: {
        formatter: (val) => `₹${val.toFixed(2)}`
      }
    },
    grid: {
      borderColor: '#e5e7eb',
      strokeDashArray: 4
    }
  };

  const series = [
    {
      name: 'Income',
      data: chartData.income
    },
    {
      name: 'Expenses',
      data: chartData.expense
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Transaction Trends</h2>
      <Chart
        options={chartOptions}
        series={series}
        type="area"
        height={350}
      />
    </div>
  );
};

export default TransactionTrendChart;

