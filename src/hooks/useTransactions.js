import { useState, useEffect } from 'react';
import { loadTransactions, saveTransactions } from '../utils/storage';

/**
 * Custom hook for managing transactions
 */
export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load transactions on mount
  useEffect(() => {
    const loaded = loadTransactions();
    setTransactions(loaded);
    setIsLoading(false);
  }, []);

  // Save transactions whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveTransactions(transactions);
    }
  }, [transactions, isLoading]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      amount: parseFloat(transaction.amount)
    };
    setTransactions(prev => [...prev, newTransaction]);
    return newTransaction;
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === id
          ? { ...updatedTransaction, id, amount: parseFloat(updatedTransaction.amount) }
          : t
      )
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const clearAllTransactions = () => {
    setTransactions([]);
  };

  return {
    transactions,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAllTransactions
  };
};

