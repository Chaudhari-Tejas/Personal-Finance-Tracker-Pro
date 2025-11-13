import { useState, useEffect } from 'react';
import { loadBudget, saveBudget } from '../utils/storage';

/**
 * Custom hook for managing budget
 */
export const useBudget = () => {
  const [budget, setBudget] = useState(null);

  useEffect(() => {
    const loaded = loadBudget();
    setBudget(loaded);
  }, []);

  const updateBudget = (newBudget) => {
    setBudget(newBudget);
    saveBudget(newBudget);
  };

  return {
    budget,
    updateBudget
  };
};

