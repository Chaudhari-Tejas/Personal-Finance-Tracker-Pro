/**
 * Calculate total income from transactions
 */
export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

/**
 * Calculate total expenses from transactions
 */
export const calculateTotalExpense = (transactions) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

/**
 * Calculate balance (income - expenses)
 */
export const calculateBalance = (transactions) => {
  const income = calculateTotalIncome(transactions);
  const expense = calculateTotalExpense(transactions);
  return income - expense;
};

/**
 * Get expenses grouped by category
 */
export const getExpensesByCategory = (transactions) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
};

/**
 * Get income grouped by category
 */
export const getIncomeByCategory = (transactions) => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
};

/**
 * Filter transactions by type
 */
export const filterTransactions = (transactions, filter) => {
  return transactions
    .filter(t => filter === 'all' ? true : t.type === filter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

/**
 * Get transactions by date range
 */
export const getTransactionsByDateRange = (transactions, startDate, endDate) => {
  if (!startDate && !endDate) return transactions;
  
  return transactions.filter(t => {
    const transactionDate = new Date(t.date);
    if (startDate && endDate) {
      return transactionDate >= new Date(startDate) && transactionDate <= new Date(endDate);
    }
    if (startDate) {
      return transactionDate >= new Date(startDate);
    }
    if (endDate) {
      return transactionDate <= new Date(endDate);
    }
    return true;
  });
};

/**
 * Search transactions by query
 */
export const searchTransactions = (transactions, query) => {
  if (!query || query.trim() === '') return transactions;
  
  const lowerQuery = query.toLowerCase();
  return transactions.filter(t => 
    t.category.toLowerCase().includes(lowerQuery) ||
    (t.description && t.description.toLowerCase().includes(lowerQuery)) ||
    t.amount.toString().includes(lowerQuery)
  );
};

/**
 * Get this month's transactions
 */
export const getThisMonthTransactions = (transactions) => {
  const thisMonth = new Date().toISOString().slice(0, 7);
  return transactions.filter(t => t.date.startsWith(thisMonth));
};

/**
 * Calculate this month's income
 */
export const calculateThisMonthIncome = (transactions) => {
  const thisMonthTransactions = getThisMonthTransactions(transactions);
  return calculateTotalIncome(thisMonthTransactions);
};

/**
 * Calculate this month's expenses
 */
export const calculateThisMonthExpense = (transactions) => {
  const thisMonthTransactions = getThisMonthTransactions(transactions);
  return calculateTotalExpense(thisMonthTransactions);
};

