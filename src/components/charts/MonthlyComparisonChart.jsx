import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';

const MonthlyComparisonChart = ({ transactions }) => {
  const chartData = useMemo(() => {
    // Group transactions by month
    const groupedByMonth = transactions.reduce((acc, transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!acc[monthKey]) {
        acc[monthKey] = { 
          month: monthName,
          income: 0, 
          expense: 0 
        };
      }
      
      if (transaction.type === 'income') {
        acc[monthKey].income += transaction.amount;
      } else {
        acc[monthKey].expense += transaction.amount;
      }
      return acc;
    }, {});

    // Sort by month
    const sortedMonths = Object.keys(groupedByMonth).sort();
    const monthNames = sortedMonths.map(key => groupedByMonth[key].month);
    const incomeData = sortedMonths.map(key => groupedByMonth[key].income);
    const expenseData = sortedMonths.map(key => groupedByMonth[key].expense);

    return {
      months: monthNames,
      income: incomeData,
      expense: expenseData
    };
  }, [transactions]);

  if (chartData.months.length === 0) {
    return null;
  }

  const chartOptions = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: {
        show: true
      },
      stacked: false
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 4
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: chartData.months
    },
    yaxis: {
      labels: {
        formatter: (val) => `₹${val.toFixed(0)}`
      }
    },
    fill: {
      opacity: 1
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
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Monthly Comparison</h2>
      <Chart
        options={chartOptions}
        series={series}
        type="bar"
        height={350}
      />
    </div>
  );
};

export default MonthlyComparisonChart;

