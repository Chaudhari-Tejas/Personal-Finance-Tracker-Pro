import { useState, useEffect } from 'react';
import { loadSavingsGoal, saveSavingsGoal } from '../utils/storage';

/**
 * Custom hook for managing savings goal
 */
export const useSavingsGoal = () => {
  const [savingsGoal, setSavingsGoal] = useState(50000);

  useEffect(() => {
    const loaded = loadSavingsGoal();
    setSavingsGoal(loaded);
  }, []);

  const updateSavingsGoal = (goal) => {
    setSavingsGoal(goal);
    saveSavingsGoal(goal);
  };

  return {
    savingsGoal,
    updateSavingsGoal
  };
};

