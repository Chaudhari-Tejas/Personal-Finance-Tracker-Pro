import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import StatsCard from './StatsCard';
import { 
  calculateTotalIncome, 
  calculateTotalExpense, 
  calculateBalance,
  calculateThisMonthIncome,
  calculateThisMonthExpense
} from '../utils/calculations';

const StatsGrid = ({ transactions }) => {
  const balance = calculateBalance(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpense = calculateTotalExpense(transactions);
  const thisMonthIncome = calculateThisMonthIncome(transactions);
  const thisMonthExpense = calculateThisMonthExpense(transactions);

  return (
    <>
      <StatsCard
        title="Total Balance"
        value={balance}
        icon={Wallet}
        valueColor={balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
        iconColor={balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
        trend={balance >= 0 ? 'Positive balance' : 'Negative balance'}
      />
      <StatsCard
        title="Total Income"
        value={totalIncome}
        icon={TrendingUp}
        valueColor="text-green-600 dark:text-green-400"
        iconColor="text-green-600 dark:text-green-400"
        trend={`₹${thisMonthIncome.toFixed(0)} this month`}
      />
      <StatsCard
        title="Total Expenses"
        value={totalExpense}
        icon={TrendingDown}
        valueColor="text-red-600 dark:text-red-400"
        iconColor="text-red-600 dark:text-red-400"
        trend={`₹${thisMonthExpense.toFixed(0)} this month`}
      />
    </>
  );
};

export default StatsGrid;

